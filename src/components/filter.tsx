import {
  Bookmark,
  Loader2,
  Plus,
  Save
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export type Field = {
  name: string;
  type: string;
};
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import MultipleSelector from "./multi-select";

type FilterDialogProps = {
  projectId: string;
  type: string;
  open: boolean;
  onClose: () => void;
  fields: Field[] | null;
  customFields: Field[] | null;
  filters: Record<string, any>;
  customFieldsFilters: Record<string, any>;
  setFilters: (newFilters: Record<string, any>) => void;
  setCustomFieldsFilters: (newFilters: Record<string, any>) => void;
  className?: string;
  title?: string;
  description?: string;
  showFilterSummary?: boolean;
  onReset?: () => void;
  // New props for saving filters
  onSaveFilter?: ({
    name,
    filters,
    type,
    projectId,
    _id,
    customFieldsFilters,
  }: {
    name: string;
    filters: Record<string, any>;
    type: string;
    projectId: string;
    _id?: string;
    customFieldsFilters: Record<string, any>;
  }) => void;
  savedFilters?: Array<{
    _id: string;
    name: string;
    filters: Record<string, any>;
  }>;
};

const FilterOptions = [
  { label: "Missing", value: "__missing__" },
  { label: "Present", value: "__present__" },
];

const PLACEHOLDER_VALUE = "__placeholder__";

export function FilterDialog({
  projectId,
  type,
  open,
  onClose,
  fields,
  customFields,
  filters,
  setFilters,
  customFieldsFilters,
  setCustomFieldsFilters,
  onSaveFilter,
  savedFilters = [],
}: FilterDialogProps) {
  const [localFilters, setLocalFilters] = useState<Record<string, any>>(
    filters || {}
  );
  const [localCustomFilters, setLocalCustomFilters] = useState<
    Record<string, string>
  >(customFieldsFilters || {});
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [selectedCustomFields, setSelectedCustomFields] = useState<string[]>(
    []
  );
  const [activeTab, setActiveTab] = useState<string>("create");
  const [activeSectionTab, setActiveSectionTab] = useState<string>("standard");
  const [filterName, setFilterName] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [showSaveForm, setShowSaveForm] = useState<boolean>(false);
  const [id, setId] = useState<string>("");

  useEffect(() => {
    setLocalFilters(filters || {});
    setLocalCustomFilters(customFieldsFilters || {});

    // Initialize selected fields based on existing filters
    if (filters && Object.keys(filters).length > 0) {
      setSelectedFields(Object.keys(filters));
    }

    if (customFieldsFilters && Object.keys(customFieldsFilters).length > 0) {
      setSelectedCustomFields(Object.keys(customFieldsFilters));
    }
  }, [filters, customFieldsFilters]);

  const { fieldsInput, fieldsSelect, fieldsBoolean, allFields } =
    useMemo(() => {
      const fieldsInput: string[] = ['photoDetails'];
      const fieldsSelect: string[] = [];
      const fieldsBoolean: string[] = ['isFreezed', "isDamaged"];
      const allFields: string[] = ['photoDetails', 'isFreezed', "isDamaged"];

      fields?.forEach((field) => {
        allFields.push(field.name);

        if (field.type === "input") {
          fieldsInput.push(field.name);
        } else if (field.type === "select") {
          fieldsSelect.push(field.name);
        } else if (field.type === "boolean") {
          fieldsBoolean.push(field.name);
        }
      });
      return { fieldsInput, fieldsSelect, fieldsBoolean, allFields };
    }, [fields]);

  const {
    customFieldsInput,
    customFieldsSelect,
    customFieldsBoolean,
    allCustomFields,
  } = useMemo(() => {
    const customFieldsInput: string[] = [];
    const customFieldsSelect: string[] = [];
    const customFieldsBoolean: string[] = [];
    const allCustomFields: string[] = [];

    customFields?.forEach((field) => {
      allCustomFields.push(field.name);

      if (field.type === "input") {
        customFieldsInput.push(field.name);
      } else if (field.type === "select") {
        customFieldsSelect.push(field.name);
      } else if (field.type === "boolean") {
        customFieldsBoolean.push(field.name);
      }
    });

    return {
      customFieldsInput,
      customFieldsSelect,
      customFieldsBoolean,
      allCustomFields,
    };
  }, [customFields]);

  const { data: standardOptions, isLoading: isLoadingStandard } = { data: {}, isLoading: false };
  const currentOptions: any = standardOptions;

  // const { data: customOptions, isLoading: isLoadingCustom } = useGetOptions({
  //projectId,
  // type,
  //   fields: JSON.stringify(customFieldsSelect)
  // }, 'filter-options-custom') as { data: Record<string, string[]>, isLoading: boolean }

  const handleChange = (
    field: string,
    value: any,
    isCustom: boolean = false
  ) => {
    if (value === PLACEHOLDER_VALUE) {
      if (isCustom) {
        const newFilters = { ...localCustomFilters };
        delete newFilters[field];
        setLocalCustomFilters(newFilters);
      } else {
        const newFilters = { ...localFilters };
        delete newFilters[field];
        setLocalFilters(newFilters);
      }
    } else {
      if (isCustom) {
        setLocalCustomFilters((prev) => ({ ...prev, [field]: value }));
      } else {
        setLocalFilters((prev) => ({ ...prev, [field]: value }));
      }
    }
  };

  const handleApply = () => {
    onClose();
    setFilters(localFilters);
    setCustomFieldsFilters(localCustomFilters);
  };

  const handleSaveFilter = () => {
    if (!filterName.trim() || !onSaveFilter) return;

    setIsSaving(true);
    onSaveFilter({
      type,
      name: filterName,
      filters: localFilters,
      customFieldsFilters: localCustomFilters,
      projectId,
      _id: id ? id : undefined,
    });
    setFilterName("");
    setId("");
  };

  const toggleFieldSelection = (field: string, isCustom: boolean = false) => {
    if (isCustom) {
      setSelectedCustomFields((prev) => {
        if (prev.includes(field)) {
          // If removing a field, also remove it from local filters
          const newFilters = { ...localCustomFilters };
          delete newFilters[field];
          setLocalCustomFilters(newFilters);
          return prev.filter((f) => f !== field);
        } else {
          return [...prev, field];
        }
      });
    } else {
      setSelectedFields((prev) => {
        if (prev.includes(field)) {
          // If removing a field, also remove it from local filters
          const newFilters = { ...localFilters };
          delete newFilters[field];
          setLocalFilters(newFilters);
          return prev.filter((f) => f !== field);
        } else {
          return [...prev, field];
        }
      });
    }
  };

  const onApplySavedFilter = (filters: any) => {
    // Handle both standard and custom filters from saved filter
    if (filters?.filters) {
      setLocalFilters(filters?.filters[0]);
      if (Object.keys(filters?.filters[0]).length) {
        setSelectedFields(Object.keys(filters.filters[0]));
      }
    }

    if (filters?.customFieldsFilters) {
      setLocalCustomFilters(filters.customFieldsFilters);
      if (Object.keys(filters.customFieldsFilters).length > 0) {
        setSelectedCustomFields(Object.keys(filters.customFieldsFilters));
      }
    }

    setFilterName(filters?.name);
    setActiveTab("create");
    setId(filters?._id);
  };

  // Function to get displayable value for a field
  const getDisplayValue = (field: string, isCustom: boolean = false) => {
    const value: any = isCustom ? localCustomFilters[field] : localFilters[field];

    return value || PLACEHOLDER_VALUE;
  };

  const renderFieldConfigSection = (isCustom: boolean = false) => {
    const currentFields = isCustom
      ? {
        input: customFieldsInput,
        select: customFieldsSelect,
        boolean: customFieldsBoolean,
      }
      : {
        input: fieldsInput,
        select: fieldsSelect,
        boolean: fieldsBoolean,
      };

    const selectedFieldsList = isCustom ? selectedCustomFields : selectedFields;
    // const currentOptions = isCustom ? customOptions : standardOptions
    const currentOptions: any = standardOptions;
    // const isLoadingOptions = isCustom ? isLoadingCustom : isLoadingStandard
    const isLoadingOptions = isLoadingStandard;

    return (
      <>
        <h3 className="text-sm font-medium text-gray-700">
          {id ? "Modify" : "Configure"} {isCustom ? "custom" : "standard"}{" "}
          filters
        </h3>
        <div className="space-y-4 h-[50vh] overflow-y-auto scrollbar-white border-t pt-4 w-full">
          {selectedFieldsList
            .filter((field) => currentFields.input.includes(field))
            .map((field) => (
              <div key={field} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium capitalize text-gray-700">
                    {field}
                  </label>
                </div>
                <div className="flex gap-3 px-2">
                  {(isCustom
                    ? localCustomFilters[field]
                    : localFilters[field]) == "__missing__" ||
                    (isCustom
                      ? localCustomFilters[field]
                      : localFilters[field]) == "__present__" ? (
                    <Input
                      placeholder={"Disabled"}
                      className="h-9 w-[150%]"
                      disabled
                    />
                  ) : (
                    <Input
                      value={
                        (isCustom
                          ? localCustomFilters[field]
                          : localFilters[field]) || ""
                      }
                      onChange={(e) =>
                        handleChange(field, e.target.value, isCustom)
                      }
                      placeholder={`Filter by ${field}`}
                      className="h-9 w-[150%]"
                    />
                  )}

                  {FilterOptions.filter(
                    (f) =>
                      f.value ===
                      (isCustom
                        ? localCustomFilters[field]
                        : localFilters[field])
                  ).length ||
                    !(isCustom
                      ? localCustomFilters[field]
                      : localFilters[field]) ||
                    (isCustom
                      ? localCustomFilters[field]
                      : localFilters[field]
                    )?.trim() === "" ? (
                    <Select
                      value={getDisplayValue(field, isCustom)}
                      onValueChange={(value) =>
                        handleChange(field, value, isCustom)
                      }
                    >
                      <SelectTrigger className="w-[50%]">
                        <SelectValue placeholder="Option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem
                          value={PLACEHOLDER_VALUE}
                          className="text-gray-400"
                        >
                          {(
                            isCustom
                              ? localCustomFilters[field]
                              : localFilters[field]
                          )
                            ? "Reset"
                            : "Select"}
                        </SelectItem>
                        {FilterOptions.map((option) => (
                          <SelectItem
                            value={option.value}
                            key={option.value}
                            className="capitalize"
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : null}
                </div>
              </div>
            ))}

          {selectedFieldsList
            .filter((field) => currentFields.select.includes(field))
            .map(
              (field) =>
                currentOptions && (
                  <div key={field} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium capitalize text-gray-700">
                        {field}
                      </label>
                    </div>
                    <div className="flex gap-3">
                      {field === "class" &&
                        localFilters[field] !== "__missing__" &&
                        localFilters[field] !== "__present__" ? (
                        <MultipleSelector
                          loadingIndicator={isLoadingOptions}
                          className="bg-white"
                          defaultOptions={
                            currentOptions[field]?.map((option: any) => ({
                              label: option,
                              value: option,
                            })) ?? []
                          }
                          placeholder="Search item"
                          value={(localFilters[field] || [])?.map((val: any) => ({
                            label: val,
                            value: val,
                          }))}
                          onChange={(selectedOptions) => {
                            const values = selectedOptions.map((opt) => opt.value);
                            handleChange(field, values, isCustom);
                          }}
                          hidePlaceholderWhenSelected
                        />
                      ) : field === "class" ? (
                        <Input disabled />
                      ) : (
                        <Select
                          value={getDisplayValue(field, isCustom)}
                          onValueChange={(value) => handleChange(field, value, isCustom)}
                        >
                          <SelectTrigger className="w-[150%]">
                            <SelectValue placeholder={`Select ${field}`} />
                          </SelectTrigger>
                          <SelectContent>
                            {isLoadingOptions ? (
                              <div className="flex justify-center p-2">
                                <Loader2 className="animate-spin h-5 w-5 text-gray-500" />
                              </div>
                            ) : (
                              <SelectGroup>
                                <SelectItem
                                  value={PLACEHOLDER_VALUE}
                                  className="text-gray-400"
                                >
                                  {(isCustom ? localCustomFilters[field] : localFilters[field])
                                    ? "Reset"
                                    : "Select"}
                                </SelectItem>
                                {(currentOptions[field] || []).map((option: string) => (
                                  <SelectItem
                                    value={option || "empty_value"}
                                    key={option || "empty_key"}
                                    className="capitalize"
                                  >
                                    {option || "(Empty)"}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            )}
                          </SelectContent>
                        </Select>
                      )}

                      {/* Secondary selector for __missing__ / __present__ etc. */}
                      <Select
                        value={getDisplayValue(field, isCustom)}
                        onValueChange={(value) => handleChange(field, value, isCustom)}
                      >
                        <SelectTrigger className="w-[50%]">
                          <SelectValue placeholder="Option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={PLACEHOLDER_VALUE} className="text-gray-400">
                            {(isCustom ? localCustomFilters[field] : localFilters[field])
                              ? "Reset"
                              : "Select"}
                          </SelectItem>
                          {FilterOptions.map((option) => (
                            <SelectItem
                              value={option.value}
                              key={option.value}
                              className="capitalize"
                            >
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                  </div>
                )
            )}

          {selectedFieldsList
            .filter((field) => currentFields.boolean.includes(field))
            .map((field) => (
              <div key={field} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium capitalize text-gray-700">
                    {field}
                  </label>
                </div>
                <Select
                  value={getDisplayValue(field, isCustom)}
                  onValueChange={(value) =>
                    handleChange(field, value, isCustom)
                  }
                >
                  <SelectTrigger className={`w-full `}>
                    <SelectValue placeholder={`Select ${field}`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">True</SelectItem>
                    <SelectItem value="false">False</SelectItem>
                    {/* {FilterOptions.map((option) => (
                      <SelectItem
                        value={option.value}
                        key={option.value}
                        className="capitalize"
                      >
                        {option.label}
                      </SelectItem>
                    ))} */}
                  </SelectContent>
                </Select>
              </div>
            ))}
        </div>
      </>
    );
  };

  const renderFilterSummary = () => {
    const standardFilterCount = Object.values(localFilters).filter(
      (l) => l?.trim?.() !== ""
    ).length;
    const customFilterCount = Object.values(localCustomFilters).filter(
      (l) => l?.trim?.() !== ""
    ).length;

    return (
      (standardFilterCount > 0 || customFilterCount > 0) && (
        <div className="pt-2 border-t">
          <h3 className="text-xs font-medium text-gray-700 mb-2">
            Filter Summary
          </h3>
          <div className="flex flex-wrap gap-1">
            {Object.entries(localFilters).map(([field, value]) => (
              <TooltipProvider key={`standard-${field}`}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="text-xs">
                      {field}: {value}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">
                      {field}:{" "}
                      {value === "__missing__"
                        ? "Missing"
                        : value === "__present__"
                          ? "Present"
                          : value}
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}

            {Object.entries(localCustomFilters).map(([field, value]) => (
              <TooltipProvider key={`custom-${field}`}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="secondary" className="text-xs">
                      {field}: {value}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">
                      Custom: {field}:{" "}
                      {value === "__missing__"
                        ? "Missing"
                        : value === "__present__"
                          ? "Present"
                          : value}
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>
      )
    );
  };

  const renderSaveFilterForm = () => {
    const hasFilters =
      Object.keys(localFilters).length > 0 ||
      Object.keys(localCustomFilters).length > 0;

    return (
      onSaveFilter &&
      hasFilters && (
        <div>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex h-9 align-center items-center gap-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition-all"
              >
                <Bookmark className="text-gray-600" />
                <span className="text-sm font-medium">
                  {id ? "Modify" : "Save"} Current Filter
                </span>
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold text-gray-800">
                  {id ? "Modify" : "Save"} Your Filter
                </DialogTitle>
              </DialogHeader>

              <div className="py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="filter-name"
                      className="text-sm font-medium text-gray-700"
                    >
                      Filter Name
                    </Label>
                    <Input
                      id="filter-name"
                      value={filterName}
                      onChange={(e) => setFilterName(e.target.value)}
                      placeholder="My Saved Filter"
                      className="w-full border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">
                      Active Filters
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(localFilters).map(([key, value]) => (
                        <div
                          key={`save-standard-${key}`}
                          className="inline-flex items-center px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs"
                        >
                          <span className="font-medium">{key}: </span> {value}
                        </div>
                      ))}
                      {Object.entries(localCustomFilters).map(
                        ([key, value]) => (
                          <div
                            key={`save-custom-${key}`}
                            className="inline-flex items-center px-2 py-1 rounded-md bg-purple-50 text-purple-700 text-xs"
                          >
                            <span className="font-medium">
                              Custom - {key}:{" "}
                            </span>{" "}
                            {value}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    Cancel
                  </Button>
                </DialogTrigger>
                <DialogTrigger asChild>
                  <Button
                    onClick={handleSaveFilter}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={!filterName.trim()}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {id ? "Update" : "Save"} Filter
                  </Button>
                </DialogTrigger>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )
    );
  };

  const renderFieldSelection = (isCustom: boolean = false) => {
    const fields = isCustom ? allCustomFields : allFields;
    const selectedFieldsList = isCustom ? selectedCustomFields : selectedFields;

    return (
      <div className="grid max-h-[40vh] min-w-[250px] overflow-y-auto p-2 border rounded-md scrollbar-white">
        {isCustom ? "Custom Fields" : "Fields"}
        {fields?.length > 0 ? (
          fields.map((field) => {
            const isChecked = selectedFieldsList.includes(field);
            return (
              <div
                key={field}
                onClick={() => toggleFieldSelection(field, isCustom)}
                className="flex items-center space-x-2 border-b py-4 cursor-pointer"
              >
                <Checkbox
                  id={`field-${isCustom ? "custom-" : ""}${field}`}
                  checked={isChecked}
                  onCheckedChange={() => { }}
                />
                <Label className="capitalize">{field}</Label>
              </div>
            );
          })
        ) : (
          <div className="text-gray-500 py-4 text-center">
            No {isCustom ? "custom " : ""}fields available
          </div>
        )}
      </div>
    );
  };

  const renderCreateFilterContent = () => {
    const showStandardTab = fields && fields?.length > 0;
    const showCustomTab = customFields && customFields?.length > 0;

    return (
      <div className="flex w-full justify-between gap-4 pt-4 pb-10">
        {/* Field Selection Section */}
        <div className="flex flex-col gap-4">
          {showStandardTab || showCustomTab ? (
            <>
              {renderFieldSelection(false)}
              {renderFieldSelection(true)}
            </>
          ) : (
            <div className="text-gray-500">No fields available</div>
          )}
        </div>

        <div className="pt-4 space-y-6 w-full ">
          {/* Filter Configuration Section */}
          {selectedFields.length > 0 ? (
            renderFieldConfigSection(false)
          ) : (
            <h1 className="w-full text-center text-gray-500">
              Select standard fields to apply filter
            </h1>
          )}
          {selectedCustomFields.length > 0 ? (
            renderFieldConfigSection(true)
          ) : (
            <h1 className="w-full text-center text-gray-500">
              Select custom fields to apply filter
            </h1>
          )}

          {/* Filter Summary */}
          {renderFilterSummary()}
        </div>
      </div>
    );
  };

  const renderSavedFiltersContent = () => (
    <div className="pt-4">
      <div className="space-y-3 max-h-[60vh] overflow-y-auto scrollbar-white">
        {savedFilters.length > 0 ? (
          savedFilters.map((filter) => (
            <div
              key={filter._id}
              className="p-3 border rounded-md hover:bg-gray-50 cursor-pointer flex justify-between items-center"
              onClick={() => onApplySavedFilter(filter)}
            >
              <div>
                <h4 className="font-medium">{filter?.name}</h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {filter?.filters?.standard &&
                    Object.keys(filter.filters.standard)
                      .slice(0, 2)
                      .map((field) => (
                        <Badge
                          key={`saved-standard-${field}`}
                          variant="outline"
                          className="text-xs"
                        >
                          {field}: {filter.filters.standard[field]}
                        </Badge>
                      ))}

                  {filter?.filters?.custom &&
                    Object.keys(filter.filters.custom)
                      .slice(0, 2)
                      .map((field) => (
                        <Badge
                          key={`saved-custom-${field}`}
                          variant="secondary"
                          className="text-xs"
                        >
                          {field}: {filter.filters.custom[field]}
                        </Badge>
                      ))}

                  {filter?.filters?.standard &&
                    filter?.filters?.custom &&
                    Object.keys(filter.filters.standard).length +
                    Object.keys(filter.filters.custom).length >
                    4 && (
                      <Badge variant="outline" className="text-xs">
                        +
                        {Object.keys(filter.filters.standard).length +
                          Object.keys(filter.filters.custom).length -
                          4}{" "}
                        more
                      </Badge>
                    )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No saved filters yet</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => setActiveTab("create")}
            >
              <Plus className="h-4 w-4 mr-1" /> Create a filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  const hasAnyFilters =
    Object.keys(localFilters).length > 0 ||
    Object.keys(localCustomFilters).length > 0;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="min-w-[64vw]">
        <div className="w-[60vw] bg-white">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="create">Create Filter</TabsTrigger>
              <TabsTrigger value="saved">Saved Filters</TabsTrigger>
            </TabsList>

            <TabsContent value="create">
              {renderCreateFilterContent()}
            </TabsContent>

            <TabsContent value="saved" >
              {renderSavedFiltersContent()}
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-2 flex justify-end space-x-2 mr-[-2]">
            {renderSaveFilterForm()}
            <Button variant="outline" onClick={onClose} className="h-9">
              Cancel
            </Button>
            {activeTab === "create" && (
              <Button
                onClick={handleApply}
                className="h-9"
                disabled={!hasAnyFilters}
              >
                Apply
              </Button>
            )}
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

type NoDataOnFilterProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  filters: Record<string, string>;
  setFilters: (newFilters: Record<string, string>) => void;
};

export const NoDataOnFilter = ({
  open,
  setOpen,
  filters,
  setFilters,
}: NoDataOnFilterProps) => {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => setOpen(isOpen)}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>No Data Found</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 gap-4">
          <div>No Data Found for the given filters</div>
          {/* <div>
                        {
                            Object.entries(filters).map(([field, value]) =>
                                <div key={field} className="flex items-center">
                                    <div className="w-15 text-sm font-medium capitalize text-gray-500">{field}</div>
                                    : <div className="ml-2 text-sm font-bold ">{value}</div>
                                </div>
                            )
                        }
                    </div> */}
          {/* either <Button variant="link" onClick={() => setFilters({})}>reset</Button>
                    the filters or <Button variant="link" onClick={() => setOpen(false)}>add</Button> new data */}
        </div>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Add Data
          </Button>
          <Button variant="destructive" onClick={() => setFilters({})}>
            Reset Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
