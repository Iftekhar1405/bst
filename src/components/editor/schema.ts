import type { ElementStylesTypes } from "./constant/common";
import type {
  KEYCHAIN_ITEM_TYPES,
  LANYARD_ITEMS_TYPES,
} from "./constant/lanyard";
import type { FIELDS_OPERATORS_TYPE } from "./logic/logicConstants";

export const ELEMENT_TYPES = {
  image: "image",
  text: "text",
  box: "box",
  qrCode: "qrcode",
  svg: "svg",
  barCode: "bar_code",
  sign: 'sign'
} as const;

export type ELEMENT_TYPES = (typeof ELEMENT_TYPES)[keyof typeof ELEMENT_TYPES];

export const ExtraAttributes = {
  photoDetails: { title: "Avatar", type: ELEMENT_TYPES.image, visible: true },
} as const;

export const CertificateType = {
  ID_CARD: "id_card",
  LANYARD: "lanyard",
  KEYCHAIN: "keychain",
} as const;
export type CertificateType =
  (typeof CertificateType)[keyof typeof CertificateType];

export const CertificateTypeLabels: Record<CertificateType, string> = {
  [CertificateType.ID_CARD]: 'Id card',
  [CertificateType.LANYARD]: 'Lanyard',
  [CertificateType.KEYCHAIN]: 'Keychain'
} as const;

type BorderStyle = "dotted" | "solid" | "double";

export type TemplateStyle = {
  id: string;
  src?: string | null;
  page: number;
  name?: string | null;
  // textAlign?: 'center' | 'left' | 'right';
  hAlign?: "center" | "left" | "right";
  vAlign?: "center" | "top" | "bottom";
  w: number;
  h: number;
  type: ELEMENT_TYPES;
  x: number;
  y: number;
  fontSize?: number | null;
  bold?: number;
  textTransform?: "uppercase" | "lowercase" | "capitalize" | null;
  color?: string | null;
  borderTopStyle?: BorderStyle;
  borderBottomStyle?: BorderStyle;
  borderLeftStyle?: BorderStyle;
  borderRightStyle?: BorderStyle;
  border_t_c?: string | null;
  border_b_c?: string | null;
  border_l_c?: string | null;
  border_r_c?: string | null;
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
  paddingTop?: number;
  paddingLeft?: number;
  paddingRight?: number;
  paddingBottom?: number;
  lineHeight?: number;
  fontFamily?: string;
  backgroundImage?: string | null;
  background?: string | null;
  autoAdjustText?: boolean;
  border_t_w?: number;
  border_b_w?: number;
  border_l_w?: number;
  border_r_w?: number;
  objectFit?: "cover" | "contain";
  rotate?: number;
  translateY?: number;
  transformOrigin?: "center" | "top" | "bottom";
  italic?: boolean;
  underline?: boolean;
  backgroundSize?: "cover" | "contain";
  backgroundRepeat?: "no-repeat" | "repeat" | "repeat-x" | "repeat-y";
  backgroundPosition?: "left" | "right" | "center" | "top" | "bottom";
  notDraggable?: boolean;
  svgWidth?: number;
  svgHeight?: number;
  svgFillColor?: string;
  svgStrokeWidth?: number;
  paths?: {
    data: string;
  }[];
};

export type StyleLogic = {
  fieldKey: string;
  operator: FIELDS_OPERATORS_TYPE;
  conditionValue: {
    value: string[];
  };
  updateFields: {
    key: ElementStylesTypes;
    value: string;
  }[];
  id: string;
};

export type EditorItem = TemplateStyle & {
  id: string;
  order: number;
  variable?: string;
  styleLogic?: StyleLogic[];

  // lanyard
  itemName?: KEYCHAIN_ITEM_TYPES | LANYARD_ITEMS_TYPES;
};
