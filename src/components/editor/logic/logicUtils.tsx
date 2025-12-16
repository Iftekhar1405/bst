import filter from "lodash/filter";
import map from "lodash/map";
import { ELEMENT_TYPES } from "../schema";
import { useDndStore } from "../store/dndStore";
import {
  LOGIC_FIELDS_TYPES,
  type LOGIC_FIELDS_TYPES_TYPE,
} from "./logicConstants";

export const useGetSelectableFields = (): {
  title: string;
  fieldKey: string;
  type: LOGIC_FIELDS_TYPES_TYPE;
  isCustom: boolean;
}[] => {
  const projectFields = useDndStore((s) => s.attributes);
  const filterFields = filter(
    projectFields,
    (f) => f.type !== ELEMENT_TYPES.image
  );
  return map(filterFields, (f) => ({
    title: f.title,
    fieldKey: f.variableKey,
    type: LOGIC_FIELDS_TYPES.option,
    isCustom: f.tag === 'Custom'
  }));
};
