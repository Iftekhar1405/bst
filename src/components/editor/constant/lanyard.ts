import { TEMPLATE_SIZES } from "./common";

export const LANYARD_ITEMS_TYPES = {
  top: "lanyard_top",
  mainFront: "lanyard_main_front",
  middle: "lanyard_middle",
  mainBack: "lanyard_main_back",
  bottom: "lanyard_bottom",
} as const;
export type LANYARD_ITEMS_TYPES =
  (typeof LANYARD_ITEMS_TYPES)[keyof typeof LANYARD_ITEMS_TYPES];

export const KEYCHAIN_ITEM_TYPES = {
  top: "keychain_top",
  mainFront: "keychain_main_front",
  mainBack: "keychain_main_back",
  bottom: "keychain_bottom",
} as const;
export type KEYCHAIN_ITEM_TYPES =
  (typeof KEYCHAIN_ITEM_TYPES)[keyof typeof KEYCHAIN_ITEM_TYPES];

export const LANYARD_OVERFLOW_STROKES = {
  [TEMPLATE_SIZES.lanyard16.value]: [
    {
      id: "item-790.9214910089181",
      name: "",
      type: "text",
      h: 3458.2677165,
      x: 56.692913386,
      y: 0,
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
    {
      id: "item-790.9214910089182",
      name: "",
      type: "text",
      h: 3458.2677165,
      x: 15.118110236,
      y: 0,
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
  ],
  [TEMPLATE_SIZES.lanyard20.value]: [
    {
      id: "item-790.9214910089181",
      name: "",
      type: "text",
      h: 3458.2677165,
      x: 67.842519685,
      y: 0,
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
    {
      id: "item-790.9214910089182",
      name: "",
      w: 1,
      type: "text",
      h: 3458.2677165,
      x: 18.708661417,
      y: 0,
      // "background": '',
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
  ],

  [TEMPLATE_SIZES.keychain20.value]: [
    {
      id: "item-790.9214910089181",
      name: "",
      type: "text",
      h: 1258.5826772,
      x: 67.842519685,
      y: 0,
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
    {
      id: "item-790.9214910089182",
      name: "",
      w: 1,
      type: "text",
      h: 1258.5826772,
      x: 18.708661417,
      y: 0,
      // "background": '',
      borderColor: "#0013de",
      borderWidth: 1,
      borderStyle: "dashed",
    },
  ],
};

export const ELEMENT_SIEBAR_PROPERTIES = {
  default: [
    "TextDecorations",
    "Name",
    "TextColor",
    "AlignHorizontal",
    "AlignVertical",
    "LineHeightAndTextAlign",
    "FontHeight",
    "BorderRadius",
    "PaddingAndMargin",
    "AutoAdjustText",
    "Background",
    "Rotate",
  ],
};
