import { ELEMENT_TYPES } from "../schema";

export const TEMPLATE_SIZES = {
  A4: { title: "A4", value: "A4", width: "210", height: "296" },
  A3: { title: "A3", value: "A3", width: "296", height: "420" },
  lanyard16: {
    title: "Lanyard 16mm",
    value: "lanyard16",
    width: "19",
    height: "915",
  },
  lanyard20: {
    title: "Lanyard 20mm",
    value: "lanyard20",
    width: "22.9",
    height: "915",
  },
  keychain20: {
    title: "Keychain 20mm",
    value: "keychain20",
    width: "22.9",
    height: "333",
  },
  custom: { title: "Custom", value: "custom", width: "210", height: "100" },
};

export const ElementStylesTypes = {
  width: "w",
  height: "h",
  top: "y",
  left: "x",
  id: "id",
  type: "type",
  page: "page",
  name: "name",
  border_b_c: "border_b_c",
  border_l_c: "border_l_c",
  border_r_c: "border_r_c",
  border_b_w: "border_b_w",
  border_l_w: "border_l_w",
  border_r_w: "border_r_w",
  border_t_c: "border_t_c",
  border_t_w: "border_t_w",
  paddingBottom: "paddingBottom",
  paddingLeft: "paddingLeft",
  paddingRight: "paddingRight",
  paddingTop: "paddingTop",
  color: "color",
  background: "background",
  bold: "bold",
  italic: "italic",
  underline: "underline",
  hAlign: "hAlign",
  vAlign: "vAlign",
  lineHeight: "lineHeight",
  fontSize: "fontSize",
  fontFamily: "fontFamily",
  borderTopStyle: "borderTopStyle",
  borderBottomStyle: "borderBottomStyle",
  borderLeftStyle: "borderLeftStyle",
  borderRightStyle: "borderRightStyle",
  autoAdjustText: "autoAdjustText",
  src: "src",
  borderTopLeftRadius: "borderTopLeftRadius",
  borderTopRightRadius: "borderTopRightRadius",
  borderBottomLeftRadius: "borderBottomLeftRadius",
  borderBottomRightRadius: "borderBottomRightRadius",
  salutation: "salutation",
  textTransform: "textTransform",
  rotate: "rotate",
  backgroundImage: "backgroundImage",
  backgroundSize: "backgroundSize",
  backgroundRepeat: "backgroundRepeat",
  backgroundPosition: "backgroundPosition",
  notDraggable: "notDraggable",
  svgWidth: "svgWidth",
  svgHeight: "svgHeight",
  svgFillColor: "svgFillColor",
  svgStrokeWidth: "svgStrokeWidth",
  objectFit: "objectFit",
  translateY: "translateY",
  transformOrigin: "transformOrigin",
} as const;
export type ElementStylesTypes =
  (typeof ElementStylesTypes)[keyof typeof ElementStylesTypes];
export const TEXT_ALIGN_TYPES = [
  { title: "Left", value: "left" },
  { title: "Right", value: "right" },
  { title: "Center", value: "center" },
  { title: "Justify", value: "justify" },
];

export const H_ALIGN_TYPES = {
  left: "left",
  right: "right",
  center: "center",
};

export const TEXT_DECORATION_TYPES = {
  BOLD: "bold",
  ITALIC: "italic",
  UNDERLINE: "underline",
  UPPER_CASE: "upperCase",
  LOWER_CASE: "lowerCase",
  CAPITALIZE: "capitalize",
  SALUTATION: "salutation",
};

export const V_ALIGN_TYPES = {
  start: "start",
  center: "center",
  end: "end",
};

export const BORDER_TYPES = [
  {
    title: "Solid",
    value: "solid",
  },
  {
    title: "Double",
    value: "double",
  },
  {
    title: "Dotted",
    value: "dotted",
  },
  {
    title: "Dashed",
    value: "dashed",
  },
];

export const FONTS_FAMILY = [
  {
    name: "Dancing Script",
  },
  {
    name: "Open Sans",
  },
  {
    name: "PT Sans",
  },
  {
    name: "Roboto",
  },
  {
    name: "Marathi Saras",
  },
  {
    name: "Arno Pro Semibold",
    font: "ArnoPro-Smbd",
  },
];

export const DEFAULT_ELEMENT_SIDEBAR_PROPERTIES = {
  [ELEMENT_TYPES.image]: [
    "WidthHeight",
    "BorderRadius",
    "PaddingAndMargin",
    "Rotate",
    "Background",
  ],
  [ELEMENT_TYPES.qrCode]: [
    "WidthHeight",
    "BorderRadius",
    "PaddingAndMargin",
    "Rotate",
    "Background",
  ],
  [ELEMENT_TYPES.box]: [
    "WidthHeight",
    "BorderRadius",
    "PaddingAndMargin",
    "Rotate",
    "Background",
  ],
  [ELEMENT_TYPES.svg]: ["WidthHeight", "Rotate", "TextColor", "SvgStrokeColor"],
};
