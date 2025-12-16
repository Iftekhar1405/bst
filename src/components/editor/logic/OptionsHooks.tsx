import map from "lodash/map";
import { useCallback, useState } from "react";
import type { LogicOptionsContextType } from "./LogicOptionContext";
import { useDndStore } from "../store/dndStore";

export const useBstOptionHook = () => {
  const searchOptions = useDndStore(s => s.getLogicOptionFieldValue);
  const [options, setOptions] = useState<LogicOptionsContextType["options"]>({
    isLoading: false,
    data: [],
  });
  const getOption = useCallback<LogicOptionsContextType["getOption"]>(
    async (fieldKey, searchValue, extraData) => {
      setOptions({
        isLoading: true,
        data: [],
      })
      const newOptions = await searchOptions(fieldKey, searchValue, extraData.isCustom);
      let newFieldValues: LogicOptionsContextType["options"]["data"] = [];
      if (fieldKey) {
        newFieldValues = map(newOptions, (a) => ({
          label: a.label,
          value: a.value,
        }));
      }

      setOptions({
        isLoading: false,
        data: newFieldValues,
      });
      return newFieldValues;
    },
    []
  );
  return { getOption, options };
};
