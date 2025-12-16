import groupBy from "lodash/groupBy";
import orderBy from "lodash/orderBy";
import { useMemo, useState } from "react";
import { accessibleOnClick } from "~/utills";
import { ELEMENT_TYPES } from "../../schema";
import { useDndStore, type EditorDndStore } from "../../store/dndStore";
import { EditorElementLabels } from "./utils";
import { Badge } from "~/components/ui/badge";
import { CustomAttributeModal } from "./customAttributeModal";
import { Button } from "~/components/ui/button";
import { PlusIcon } from "lucide-react";
import type { CustomAttributeType } from "~/schema";

export const EditorElements = () => {
  const addItemAction = useDndStore((s) => s.addItemAction);
  const handleAddItem = (type: ELEMENT_TYPES) => {
    addItemAction({
      type: type,
      w: 100,
      h: 100,
      y: 0,
      x: 0,
    });
  };

  return (
    <div className="bg-white p-2 h-full overflow-auto">
      <div className="grid grid-cols-4 gap-2">
        {Object.entries(EditorElementLabels).map(([key, value]) => {
          return (
            <div
              key={key}
              className="px-4 py-6 border-1 rounded-md cursor-pointer"
              {...accessibleOnClick(() => handleAddItem(key as ELEMENT_TYPES))}
            >
              <div className="flex justify-center items-center">
                {value.icon}
              </div>
            </div>
          );
        })}
      </div>
      <Attributes />
    </div>
  );
};

const Attributes = () => {
  const [isCustomAttributeModalOpen, setIsCustomAttributeModalOpen] =
    useState(false);
  const data = useDndStore((s) => s.attributes);
  const customAttributes = useDndStore((s) => s.customAttributes);
  const addCustomAttributes = useDndStore((s) => s.addCustomAttribute);
  const addItemAction = useDndStore((s) => s.addItemAction);
  const orderedAttributes = useMemo(
    () =>
      groupBy(orderBy(data, ["title", "type"]), (i) => i.attributeType ?? ""),
    [data]
  );

  const handleAddItem = (item: EditorDndStore["attributes"][0]) => {
    addItemAction({
      type: item.type,
      w: 100,
      h: 100,
      y: 0,
      x: 0,
      ...(item.type === ELEMENT_TYPES.text
        ? { name: item.title }
        : {
            src: item.value,
          }),
      variable: item.variableKey,
      ...(item.type === ELEMENT_TYPES.image
        ? {
            src: item.value,
          }
        : {}),
    });
  };
  
  const handleAddNewCustomAttribute = (attribute: CustomAttributeType) => {
    addItemAction({
      type: ELEMENT_TYPES.text,
      w: 100,
      h: 100,
      y: 0,
      x: 0,
      name: attribute.label,
      variable: attribute.label
    });
  }

  const selectableFields = useMemo(() => {
    return data
      .filter((f) => f.type === ELEMENT_TYPES.text)
      .map((f) => ({
        title: f.title,
        value: f.value,
      }));
  }, [data]);

  return (
    <div className="mt-4">
      <CustomAttributeModal
        isOpen={isCustomAttributeModalOpen}
        onClose={() => setIsCustomAttributeModalOpen(false)}
        fieldOptions={selectableFields}
        createNewField={addCustomAttributes}
      />
      {Object.keys(orderedAttributes).map((groupType) => {
        return (
          <div className="mb-4">
            <div className="mb-4 font-bold">{groupType}</div>
            {orderedAttributes[groupType].map((item) => {
              return (
                <div
                  key={item.title}
                  className="p-2 border hover:bg-gray-100 hover:shadow-md cursor-pointer"
                  {...accessibleOnClick(() => handleAddItem(item))}
                >
                  <div className="flex w-full justify-between items-center gap-2">
                    <div className="flex grow items-center gap-2">
                      {EditorElementLabels[item.type]?.icon}
                      <div className="text-sm font-medium">{item.title}</div>
                    </div>
                    {item.tag && <Badge>{item.tag}</Badge>}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
      <div className="mb-4">
        <div className="mb-4 font-bold">Custom attributes</div>
        {customAttributes.map((item) => {
          return (
            <div
              key={item.key}
              className="p-2 border hover:bg-gray-100 hover:shadow-md cursor-pointer"
              {...accessibleOnClick(() => handleAddNewCustomAttribute(item))}
            >
              <div className="flex w-full justify-between items-center gap-2">
                <div className="flex grow items-center gap-2">
                  {EditorElementLabels.text?.icon}
                  <div className="text-sm font-medium">{item.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Button
        className="w-full mt-4"
        onClick={() => setIsCustomAttributeModalOpen(true)}
      >
        <PlusIcon /> Create new field
      </Button>
    </div>
  );
};
