import filter from "lodash/filter";
import { ElementStylesTypes } from "../constant/common";
import { ELEMENT_TYPES } from "../schema";

export const FIELDS_OPERATORS = {
  lessThan: "<",
  graterThan: ">",
  lessThanOrEqual: "<=",
  graterThanOrEqual: ">=",
  equal: "=",
  notEqual: "!=",
  exist: "exist",
} as const;
export type FIELDS_OPERATORS_TYPE =
  (typeof FIELDS_OPERATORS)[keyof typeof FIELDS_OPERATORS];

export const LOGIC_FIELDS_TYPES = {
  option: "option",
  number: "number",
  text: "text",
} as const;
export type LOGIC_FIELDS_TYPES_TYPE =
  (typeof LOGIC_FIELDS_TYPES)[keyof typeof LOGIC_FIELDS_TYPES];

export const CHANGE_PROPERTY_VALUE_TYPE = {
  number: "number",
  text: "text",
  color: "color",
  image: "image",
  imageOrColor: "imageOrColor",
  pixel: "pixel",
} as const;
export type CHANGE_PROPERTY_VALUE_TYPE_TYPE =
  (typeof CHANGE_PROPERTY_VALUE_TYPE)[keyof typeof CHANGE_PROPERTY_VALUE_TYPE];

const FIELDS_OPERATORS_WITH_TITLE = {
  lessThan: { title: "Less than", value: FIELDS_OPERATORS.lessThan },
  graterThan: { title: "Greater than", value: FIELDS_OPERATORS.graterThan },
  lessThanOrEqual: {
    title: "Less than Or Equal",
    value: FIELDS_OPERATORS.lessThanOrEqual,
  },
  graterThanOrEqual: {
    title: "Greater than Or Equal",
    value: FIELDS_OPERATORS.graterThanOrEqual,
  },
  equal: { title: "Equal", value: FIELDS_OPERATORS.equal },
  notEqual: { title: "Not Equal", value: FIELDS_OPERATORS.notEqual },
  exists: { title: "Exists", value: FIELDS_OPERATORS.exist },
};

export const LOGIC_OPERATORS = {
  [LOGIC_FIELDS_TYPES.option]: [
    FIELDS_OPERATORS_WITH_TITLE.equal,
    FIELDS_OPERATORS_WITH_TITLE.notEqual,
    FIELDS_OPERATORS_WITH_TITLE.exists,
  ],
  [LOGIC_FIELDS_TYPES.number]: [
    FIELDS_OPERATORS_WITH_TITLE.equal,
    FIELDS_OPERATORS_WITH_TITLE.notEqual,
    FIELDS_OPERATORS_WITH_TITLE.graterThan,
    FIELDS_OPERATORS_WITH_TITLE.lessThan,
    FIELDS_OPERATORS_WITH_TITLE.graterThanOrEqual,
    FIELDS_OPERATORS_WITH_TITLE.lessThanOrEqual,
  ],
  [LOGIC_FIELDS_TYPES.text]: [
    FIELDS_OPERATORS_WITH_TITLE.equal,
    FIELDS_OPERATORS_WITH_TITLE.notEqual,
    FIELDS_OPERATORS_WITH_TITLE.exists,
  ],
};

export const CHANGABLE_PROPERTIES: Partial<
  Record<
    ElementStylesTypes,
    {
      title: string;
      key: ElementStylesTypes;
      type: CHANGE_PROPERTY_VALUE_TYPE_TYPE;
    }
  >
> = {
  [ElementStylesTypes.width]: {
    title: "Width",
    key: ElementStylesTypes.width,
    type: CHANGE_PROPERTY_VALUE_TYPE.pixel,
  },
  [ElementStylesTypes.height]: {
    title: "Height",
    key: ElementStylesTypes.height,
    type: CHANGE_PROPERTY_VALUE_TYPE.pixel,
  },
  [ElementStylesTypes.background]: {
    title: "Background",
    key: ElementStylesTypes.background,
    type: CHANGE_PROPERTY_VALUE_TYPE.color,
  },
  [ElementStylesTypes.color]: {
    title: "Color",
    key: ElementStylesTypes.color,
    type: CHANGE_PROPERTY_VALUE_TYPE.color,
  },
  [ElementStylesTypes.name]: {
    title: "Text",
    key: ElementStylesTypes.name,
    type: CHANGE_PROPERTY_VALUE_TYPE.text,
  },
  [ElementStylesTypes.borderTopLeftRadius]: {
    title: "Border Top Left Radius",
    key: ElementStylesTypes.borderTopLeftRadius,
    type: CHANGE_PROPERTY_VALUE_TYPE.text,
  },
  [ElementStylesTypes.borderBottomLeftRadius]: {
    title: "Border Bottom Left Radius",
    key: ElementStylesTypes.borderBottomLeftRadius,
    type: CHANGE_PROPERTY_VALUE_TYPE.text,
  },
  [ElementStylesTypes.borderTopRightRadius]: {
    title: "Border Top Right Radius",
    key: ElementStylesTypes.borderTopRightRadius,
    type: CHANGE_PROPERTY_VALUE_TYPE.text,
  },
  [ElementStylesTypes.borderBottomRightRadius]: {
    title: "Border Bottom Right Radius",
    key: ElementStylesTypes.borderBottomRightRadius,
    type: CHANGE_PROPERTY_VALUE_TYPE.text,
  },
};

export const ELEMENT_CHANGABLE_PROPERTIES: Record<
  ELEMENT_TYPES,
  {
    title: string;
    key: ElementStylesTypes;
    type: CHANGE_PROPERTY_VALUE_TYPE_TYPE;
  }[]
> = {
  [ELEMENT_TYPES.image]: filter(
    [
      CHANGABLE_PROPERTIES[ElementStylesTypes.width],
      CHANGABLE_PROPERTIES[ElementStylesTypes.height],
      CHANGABLE_PROPERTIES[ElementStylesTypes.background],
      CHANGABLE_PROPERTIES[ElementStylesTypes.color],
      CHANGABLE_PROPERTIES[ElementStylesTypes.name],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopLeftRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomLeftRadius],
    ],
    (v) => v !== undefined
  ),
  [ELEMENT_TYPES.text]: filter(
    [
      CHANGABLE_PROPERTIES[ElementStylesTypes.width],
      CHANGABLE_PROPERTIES[ElementStylesTypes.height],
      CHANGABLE_PROPERTIES[ElementStylesTypes.background],
      CHANGABLE_PROPERTIES[ElementStylesTypes.color],
      CHANGABLE_PROPERTIES[ElementStylesTypes.name],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopLeftRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomLeftRadius],
    ],
    (v) => v !== undefined
  ),
  [ELEMENT_TYPES.box]: filter(
    [
      CHANGABLE_PROPERTIES[ElementStylesTypes.width],
      CHANGABLE_PROPERTIES[ElementStylesTypes.height],
      CHANGABLE_PROPERTIES[ElementStylesTypes.background],
      CHANGABLE_PROPERTIES[ElementStylesTypes.color],
      CHANGABLE_PROPERTIES[ElementStylesTypes.name],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopLeftRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomLeftRadius],
    ],
    (v) => v !== undefined
  ),
  [ELEMENT_TYPES.qrCode]: filter(
    [
      CHANGABLE_PROPERTIES[ElementStylesTypes.width],
      CHANGABLE_PROPERTIES[ElementStylesTypes.height],
      CHANGABLE_PROPERTIES[ElementStylesTypes.background],
      CHANGABLE_PROPERTIES[ElementStylesTypes.color],
      CHANGABLE_PROPERTIES[ElementStylesTypes.name],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopLeftRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderTopRightRadius],
      CHANGABLE_PROPERTIES[ElementStylesTypes.borderBottomLeftRadius],
    ],
    (v) => v !== undefined
  ),
  [ELEMENT_TYPES.svg]: [],
  [ELEMENT_TYPES.barCode]: [],
  [ELEMENT_TYPES.sign]: []
};
