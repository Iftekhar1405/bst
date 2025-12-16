import concat from "lodash/concat";
import find from "lodash/find";
import map from "lodash/map";
import { CheckIcon, PlusIcon } from "lucide-react";
import { useEffect, useMemo, useState, type JSX } from "react";
import { MdDelete } from "react-icons/md";
import { Loader } from "~/components/loader";
import MultipleSelector from "~/components/multi-select";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { RandomColorPicker } from "../common/randomColorPicker";
import type { ElementStylesTypes } from "../constant/common";
import type { ELEMENT_TYPES, StyleLogic } from "../schema";
import { createKey, useDndStore } from "../store/dndStore";
import {
  CHANGABLE_PROPERTIES,
  CHANGE_PROPERTY_VALUE_TYPE,
  ELEMENT_CHANGABLE_PROPERTIES,
  FIELDS_OPERATORS,
  LOGIC_FIELDS_TYPES,
  LOGIC_OPERATORS,
  type CHANGE_PROPERTY_VALUE_TYPE_TYPE,
  type FIELDS_OPERATORS_TYPE,
} from "./logicConstants";
import {
  LogicOptionsProvider,
  useLogicOptionsContext,
} from "./LogicOptionContext";
import { useGetSelectableFields } from "./logicUtils";
import filter from "lodash/filter";
import { Clickable } from "../common/clickable";

const DEFAULT_FIELD_VALUE = {
  fieldKey: "",
  operator: "",
  conditionValue: { value: [""] },
  updateFields: [],
};

type LogicModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const LogicModal = (props: LogicModalProps) => {
  const { isOpen, onClose } = props;
  const [logics, setLogics] = useState<StyleLogic[]>([]);
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const currentActiveElement = useDndStore((s) =>
    activeDraggable ? s.items[activeDraggable] : null
  );
  const addItemPropAction = useDndStore((s) => s.addItemPropAction);

  useEffect(() => {
    if (
      currentActiveElement &&
      Array.isArray(currentActiveElement.styleLogic) &&
      currentActiveElement.styleLogic?.length > 0
    ) {
      setLogics(currentActiveElement.styleLogic);
    } else {
      setLogics([{ ...DEFAULT_FIELD_VALUE, id: createKey() }] as StyleLogic[]);
    }
  }, [currentActiveElement?.styleLogic]);

  const handleAddNew = () => {
    setLogics(
      (p) => [...p, { ...DEFAULT_FIELD_VALUE, id: createKey() }] as StyleLogic[]
    );
  };

  const handleUpdate: SingleLogicProps["handleUpdate"] = (id, newValues) => {
    setLogics((p) =>
      map(p, (field) => (field.id === id ? { ...field, ...newValues } : field))
    );
  };

  const handleDelete: SingleLogicProps["onDelete"] = (id) => {
    setLogics((p) => filter(p, (field) => field.id !== id));
  };

  const handleSaveChanges = () => {
    if (activeDraggable) {
      const newFilters = logics.filter(
        (l) =>
          l.fieldKey &&
          l.operator &&
          (l.conditionValue !== null || l.conditionValue !== undefined) &&
          l.updateFields?.length > 0
      );
      addItemPropAction({
        id: activeDraggable,
        props: {
          styleLogic: newFilters,
        },
      });
    }
    onClose();
  };

  return (
    <LogicOptionsProvider>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-h-[90vh] min-h-[700px] min-w-[600px] overflow-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Add New Logic
            </DialogTitle>
          </DialogHeader>
          <div>
            <div className="flex flex-col gap-4 items-stretch">
              {map(logics, (logic) => {
                return (
                  <SingleLogic
                    elementType={currentActiveElement?.type}
                    key={logic.id}
                    logic={logic}
                    handleUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                );
              })}
            </div>
            <div className="flex justify-center mb-4">
              <Button variant="outline" className="mt-4" onClick={handleAddNew}>
                <PlusIcon />
                Add New
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button className="w-full" onClick={handleSaveChanges}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </LogicOptionsProvider>
  );
};

type SingleLogicProps = {
  logic: StyleLogic;
  elementType?: ELEMENT_TYPES;
  handleUpdate: (id: StyleLogic['id'], values: Partial<StyleLogic>) => void;
  onDelete: (id: StyleLogic['id']) => void;
};

const SingleLogic = ({
  logic,
  elementType,
  handleUpdate,
  onDelete,
}: SingleLogicProps) => {
  const { getOption, options } = useLogicOptionsContext();

  const changeValue = (values: Partial<StyleLogic>) => {
    handleUpdate(logic.id, values);
  };

  const handleFieldChange = (newField: StyleLogic["fieldKey"]) => {
    changeValue({
      fieldKey: newField,
      conditionValue: {
        value: [""],
      },
      updateFields: [],
      operator: FIELDS_OPERATORS.equal,
    });
  };

  const handleAddNewProperty = (data: StyleLogic["updateFields"][0]) => {
    changeValue({ updateFields: [...(logic.updateFields ?? []), data] });
  };

  const removeStyle = (i: number) => {
    const styleFields = logic.updateFields || [];
    changeValue({
      updateFields: concat(styleFields.slice(0, i), styleFields.slice(i + 1)),
    });
  };

  const selectable_logic_fields = useGetSelectableFields();
  const selectedField = useMemo(
    () =>
      find(selectable_logic_fields, (f) => f.fieldKey === logic.fieldKey) ?? null,
    [logic.fieldKey, selectable_logic_fields]
  );
  const fieldType = useMemo(
    () =>
      selectedField?.type,
    [selectedField]
  );

  const operators = useMemo(
    () => (fieldType ? LOGIC_OPERATORS[fieldType] : []),
    [fieldType]
  );

  const filteredValues = useMemo( () => filter(logic.conditionValue.value).map(v => ({
    label: v,
    value: v,
  })), [logic.conditionValue.value] ) ;

  return (
    <div className="flex flex-col gap-4 border-2 border-orange-50 bg-orange-50 rounded-lg px-4 py-4">
      <div>
        <div className="flex justify-between items-center">
          <div className="font-bold mb-2">Field</div>
          <Clickable onClick={() => onDelete(logic.id)} className="text-red-400 hover:bg-red-100">
            <MdDelete size={20} />
          </Clickable>
        </div>
        <div className="text-sm mb-2">Field on which conditions will apply</div>
        <Select
          value={logic.fieldKey}
          onValueChange={(v) => handleFieldChange(v)}
        >
          <SelectTrigger className="bg-white w-[50%]">
            <div className="truncate max-w-[160px] text-sm">
              {
                selectable_logic_fields.find(
                  (l) => l.fieldKey === logic.fieldKey
                )?.title
              }
            </div>
          </SelectTrigger>
          <SelectContent>
            {selectable_logic_fields.map((option) => (
              <SelectItem
                value={option.fieldKey}
                key={option.fieldKey}
                className="capitalize"
              >
                {option.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex w-full">
        <div>
          <div>
            <div className="font-bold mb-2">Operator</div>
            <div className="text-sm mb-2">Operator to use for check</div>
            <Select
              value={logic.operator}
              onValueChange={(v) =>
                changeValue({ operator: v as FIELDS_OPERATORS_TYPE })
              }
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Option" />
              </SelectTrigger>
              <SelectContent>
                {operators.map((option) => (
                  <SelectItem
                    value={option.value}
                    key={option.value}
                    className="capitalize"
                  >
                    {option.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="ml-8 grow">
          <div>
            <div className="font-bold mb-2">Compare Value</div>
            <div className="text-sm">compare field value to </div>
            <div className="mt-2">
              {logic.operator === FIELDS_OPERATORS.exist ? (
                <Select
                  value={logic.conditionValue.value[0]}
                  onValueChange={(v) =>
                    changeValue({
                      conditionValue: {
                        value: [v],
                      },
                    })
                  }
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No</SelectItem>
                    <SelectItem value="1">Yes</SelectItem>
                  </SelectContent>
                </Select>
              ) : fieldType === LOGIC_FIELDS_TYPES.option ? (
                (
                  <div>
                    <MultipleSelector
                    loadingIndicator={options.isLoading}
                     className="bg-white"
                      defaultOptions={options?.data ?? []}
                      placeholder="Search item"
                      value={filteredValues}
                        onChange={(e) => {
                          changeValue({
                            conditionValue: { value: e.map((v) => v.value) },
                          })
                        }
                      }
                      triggerSearchOnFocus
                      onSearch={async (s) => {
                        return await getOption(logic.fieldKey, s,{
                          isCustom: selectedField?.isCustom
                        });
                      }}
                      hidePlaceholderWhenSelected
                    />
                  </div>
                )
              ) :  (
                <Input
                  className="bg-white"
                  value={logic.conditionValue.value[0]}
                  onChange={(e) =>
                    changeValue({ conditionValue: { value: [e.target.value] } })
                  }
                  placeholder="input value"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full items-stretch">
        <div>
          <div className="font-bold mb-2">Change Element Properties To</div>
          <div className="text-sm">
            if condition return true apply this styles to element
          </div>
          {map(logic?.updateFields, (f, index) => {
            const propertyDetail = CHANGABLE_PROPERTIES[f.key];
            if (!propertyDetail) return;
            return (
              <div className="mt-2">
                <div className="flex gap-2 rounded-md border px-4 py-2 items-center">
                  <div className="text-sm w-1/2">{propertyDetail.title}</div>
                  <div className="flex items-center w-1/2 justify-end">
                    <div className="mr-2">
                      <RenderChangeableElement
                        isPreview={true}
                        fieldKeyElementType={propertyDetail.type}
                        currentValue={f.value}
                      />
                    </div>
                    <Button
                      className="ml-2"
                      onClick={() => removeStyle(index)}
                      variant="destructive"
                    >
                      <MdDelete />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <NewChangeableProperties
          handleAddNewProperty={handleAddNewProperty}
          elementType={elementType}
        />
      </div>
    </div>
  );
};

type NewChangeablePropertiesProps = {
  elementType?: ELEMENT_TYPES;
  handleAddNewProperty: (data: StyleLogic["updateFields"][0]) => void;
};

const NewChangeableProperties = ({
  elementType,
  handleAddNewProperty,
}: NewChangeablePropertiesProps) => {
  const [value, setValue] = useState({ key: "", value: "" });
  const properties = elementType
    ? ELEMENT_CHANGABLE_PROPERTIES?.[elementType]
    : [];
  const changeValue: RenderChangeableElementProps["changeValue"] = (value) => {
    setValue((p) => ({ ...p, value: value }));
  };

  const fieldKeyElementType = useMemo(
    () => find(properties, (p) => p.key === value.key)?.type,
    [value]
  );

  const currentValue = useMemo(() => {
    return value.value;
  }, [value]);

  const createNewField = () => {
    if (value.key) {
      handleAddNewProperty({
        key: value.key as ElementStylesTypes,
        value: value.value,
      });
    }
  };

  return (
    <div className="relative">
      <div className="mt-2">
        <div className="flex items-center rounded-md border px-4 py-2 text-white gap-2">
          <Select
            value={value.key}
            onValueChange={(v) =>
              setValue((p) => ({ ...p, key: v, value: "" }))
            }
          >
            <SelectTrigger className="w-[50%] bg-white text-gray-900">
              <SelectValue placeholder="--select property--">
                <div className="truncate max-w-[160px] text-sm">
                  {properties.find((p) => p.key === value.key)?.title}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {properties.map((property) => (
                <SelectItem key={property.key} value={property.key}>
                  {property.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex grow justify-end items-center">
            {fieldKeyElementType && (
              <RenderChangeableElement
                fieldKeyElementType={fieldKeyElementType}
                currentValue={currentValue}
                changeValue={changeValue}
              />
            )}
            <div className="ml-4">
              <Button onClick={createNewField} variant="secondary">
                <CheckIcon />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type RenderChangeableElementProps = {
  fieldKeyElementType: CHANGE_PROPERTY_VALUE_TYPE_TYPE;
  currentValue: string;
  isPreview?: boolean;
  changeValue?: (value: string) => void;
};

const RenderChangeableElement = ({
  fieldKeyElementType,
  currentValue,
  changeValue,
  isPreview = false,
}: RenderChangeableElementProps) => {
  const ELEMENTS_INPUT: Record<CHANGE_PROPERTY_VALUE_TYPE_TYPE, JSX.Element> = {
    [CHANGE_PROPERTY_VALUE_TYPE.color]: (
      <ColorChange
        value={currentValue}
        isPreview={isPreview}
        onChange={changeValue}
      />
    ),
    [CHANGE_PROPERTY_VALUE_TYPE.pixel]: (
      <PixelChange
        value={currentValue}
        isPreview={isPreview}
        onChange={changeValue}
      />
    ),
    [CHANGE_PROPERTY_VALUE_TYPE.text]: (
      <TextChange
        value={currentValue}
        isPreview={isPreview}
        onChange={changeValue}
      />
    ),
    [CHANGE_PROPERTY_VALUE_TYPE.number]: <div />,
    [CHANGE_PROPERTY_VALUE_TYPE.image]: <div />,
    [CHANGE_PROPERTY_VALUE_TYPE.imageOrColor]: <div />,
  };
  return <>{ELEMENTS_INPUT[fieldKeyElementType]}</>;
};

type TextChangeProps = {
  value: string;
  isPreview?: boolean;
  onChange?: (value: string) => void;
};

const TextChange = ({ value, onChange, isPreview }: TextChangeProps) => {
  return (
    <div>
      {isPreview ? (
        <div>{value}</div>
      ) : (
        <Input
          className="text-gray-900 bg-white"
          type="text"
          value={value.replaceAll("px", "")}
          onChange={(e) => onChange?.(e.target.value)}
        />
      )}
    </div>
  );
};

type PixelChangeProps = {
  value: string;
  isPreview?: boolean;
  onChange?: (value: string) => void;
};

const PixelChange = ({ value, onChange, isPreview }: PixelChangeProps) => {
  return (
    <div>
      {isPreview ? (
        <div>{value} px</div>
      ) : (
        <div className="flex gap-2 text-gray-800">
          <Input
            type="number"
            className="bg-white"
            value={value.replaceAll("px", "")}
            onChange={(e) => onChange?.(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

type ColorChangeProps = {
  value: string;
  isPreview?: boolean;
  onChange?: (value: string) => void;
};

const ColorChange = ({ value, onChange, isPreview }: ColorChangeProps) => {
  return (
    <div>
      {isPreview ? (
        <div
          style={{ background: value }}
          className="h-8 w-8 rounded-full"
        ></div>
      ) : (
        <RandomColorPicker
          rounded
          defaultValue={value}
          onChange={(v) => onChange?.(v ?? "#000000")}
        />
      )}
    </div>
  );
};
