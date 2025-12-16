import { KeyboardCode } from "@dnd-kit/core";
import axios from "axios";
import concat from "lodash/concat";
import find from "lodash/find";
import omit from "lodash/omit";
import orderBy from "lodash/orderBy";
import { create } from "zustand";
import { STATUS } from "../constant/api";
import { ElementStylesTypes } from "../constant/common";
import { KEYCHAIN_ITEM_TYPES, LANYARD_ITEMS_TYPES } from "../constant/lanyard";
import { convertMMToPx } from "../helper/size";
import type { LogicOptionsContextType } from "../logic/LogicOptionContext";
import {
  CertificateType,
  ELEMENT_TYPES,
  type EditorItem,
  type TemplateStyle,
} from "../schema";
import type { CustomAttributeType } from "~/schema";
import { uniqBy } from "lodash";

export const createKey = () => {
  const newId = "item-" + new Date().getTime().toString();
  return newId;
};

export const KeyboardListeningKeys = {
  Delete: {
    key: "Delete",
    ctrlKey: [false],
    shiftKey: [false],
  },
  KeyC: {
    key: "KeyC",
    ctrlKey: [true],
    shiftKey: [false],
  },
  KeyV: {
    key: "KeyV",
    ctrlKey: [true],
    shiftKey: [false],
  },
  KeyZ: {
    key: "KeyZ",
    ctrlKey: [true],
    shiftKey: [false],
  },
  Equal: {
    key: "Equal",
    ctrlKey: [true],
    shiftKey: [false],
  },
  Minus: {
    key: "Minus",
    ctrlKey: [true],
    shiftKey: [false],
  },
  KeyS: {
    key: "KeyS",
    ctrlKey: [true],
    shiftKey: [false],
  },
  ArrowUp: {
    key: "ArrowUp",
    ctrlKey: [true, false],
    shiftKey: [true, false],
  },
  ArrowDown: {
    key: "ArrowDown",
    ctrlKey: [true, false],
    shiftKey: [true, false],
  },
  ArrowLeft: {
    key: "ArrowLeft",
    ctrlKey: [true, false],
    shiftKey: [true, false],
  },
  ArrowRight: {
    key: "ArrowRight",
    ctrlKey: [true, false],
    shiftKey: [true, false],
  },
};

export type EditorDndStore = {
  items: Record<string, EditorItem>;
  allItems: EditorItem[];
  templateType: CertificateType;
  pageDetails: {
    pageNo: number;
    pageBorderWidth?: null | number;
    pageBorderColor?: null | string;
    pageMarginTop: null | number;
    pageMarginBottom: null | number;
    pageMarginLeft: null | number;
    pageMarginRight: null | number;
    width: number;
    height: number;
    bgColor: null | string;
    bgImageUrl: null | string;
  };
  templatePages: EditorDndStore["pageDetails"][];
  mode: "edit" | "preview";
  zoomRatio: number;
  commonDetails: Record<ELEMENT_TYPES, Partial<EditorItem>>;
  background: {
    type: "color" | "template";
    color?: string | null;
    image?: string | null;
  };
  activeProps: Partial<TemplateStyle>;
  activeDraggable?: EditorItem["id"] | null;
  getGoogleFontStatus: STATUS;
  googleFonts: {
    family: string;
    variants?: string[];
    subsets?: string[];
    version?: string;
    lastModified?: string;
    files: Record<string, string>;
    category?: string;
    kind?: string;
    menu?: string;
    isCustom?: boolean;
  }[];
  currentFonts: {
    name: string;
    url: string;
  }[];
  templateBackgrounds: {
    url: string;
    title: string;
  }[];
  templateImages: {
    url: string;
    title: string;
  }[];

  customAttributes: CustomAttributeType[];
  attributes: {
    title: string;
    type: ELEMENT_TYPES;
    variableKey: string;
    value: string;
    attributeType?: string;
    tag?: string | null;
  }[];
  copyElement?: EditorItem;
  history: {
    items: EditorDndStore["items"];
    background: EditorDndStore["background"];
    page: EditorDndStore["currentPage"];
  }[];
  multiPages: boolean;
  currentPage: number;
  maximumPages: number;

  getUpdateTemplate: () => {
    items: EditorDndStore["allItems"];
    pages: EditorDndStore["templatePages"];
    fonts: EditorDndStore["currentFonts"];
    templateType: CertificateType;
    customAttributes: CustomAttributeType[]
  };
  calculateMaxPages: () => void;
  addNewPage: (page: number) => void;
  deletePage: (page: number) => void;
  saveCurrentPageItems: () => EditorDndStore["allItems"];
  setCurrentPage: (page: number) => void;

  setTemplatePages: (payload: EditorDndStore["templatePages"]) => void;
  setPageDetails: (payload: Partial<EditorDndStore["pageDetails"]>) => void;
  setItemsAction: (payload: EditorDndStore["items"]) => void;
  setAllItemsAction: (payload: EditorDndStore["allItems"]) => void;
  addItemAction: (payload: Omit<EditorItem, "id" | "order" | "page">) => void;
  addItemPropAction: (payload: {
    id: EditorItem["id"];
    props: Partial<EditorItem>;
  }) => void;
  addActiveItemPropAction: (props: Partial<EditorItem>) => void;
  addActiveItemAction: (payload: EditorDndStore["activeDraggable"]) => void;
  addActiveItemPropsAction: (payload: EditorDndStore["activeProps"]) => void;
  deleteItem: (id: EditorItem["id"]) => void;
  changeMode: (m: EditorDndStore["mode"]) => void;
  setZoomRatio: (r: EditorDndStore["zoomRatio"]) => void;
  handleKeyPressed: (
    key: string,
    isShiftKeyPressed: boolean,
    isCtrlKeyPressed: boolean
  ) => void;

  getDefaultDetails: (type: ELEMENT_TYPES) => Partial<EditorItem>;
  setDefaultDetails: (
    type: ELEMENT_TYPES,
    newData: Partial<EditorItem>
  ) => void;

  getGoogleFonts: () => void;
  setGoogleFonts: (fonts: EditorDndStore["googleFonts"]) => void;

  setFonts: (fonts: EditorDndStore["currentFonts"]) => void;

  /* context menu options */
  sendItemToBack: (itemKey: EditorItem["id"]) => void;
  sendItemToBackward: (itemKey: EditorItem["id"]) => void;
  sendItemToFront: (itemKey: EditorItem["id"]) => void;
  sendItemToForward: (itemKey: EditorItem["id"]) => void;

  // Background
  setBackground: (payload: EditorDndStore["background"]) => void;
  setTemplateBackgrounds: (
    payload: EditorDndStore["templateBackgrounds"]
  ) => void;
  setTemplateImages: (payload: EditorDndStore["templateImages"]) => void;

  // Attributes
  setAttributes: (payload: EditorDndStore["attributes"]) => void;

  createHistory: () => void;
  selectFontFamily: (
    fontFamily: EditorDndStore["googleFonts"][0],
    itemId: EditorItem["id"]
  ) => void;

  getLogicOptionFieldValue: (
    fieldKey: string,
    searchValue: string,
    isCustom?: boolean
  ) => Promise<LogicOptionsContextType["options"]["data"]>;
  setGetLogicOptionFieldValue: (
    callback: EditorDndStore["getLogicOptionFieldValue"]
  ) => void;
  setTemplateType: (templateType: CertificateType) => void;
  setCustomAttribute: (data: CustomAttributeType[]) => void;
  addCustomAttribute: (data: CustomAttributeType) => void;
};

export const useDndStore = create<EditorDndStore>((set, get) => ({
  templateType: CertificateType.ID_CARD,
  items: {},
  allItems: [],
  history: [],
  templateBackgrounds: [],
  templateImages: [],
  attributes: [],
  customAttributes: [],
  currentFonts: [],
  pageDetails: {
    pageNo: 1,
    pageBorderWidth: null,
    pageBorderColor: null,
    pageMarginTop: null,
    pageMarginBottom: null,
    pageMarginLeft: null,
    pageMarginRight: null,
    width: 0,
    height: 0,
    bgColor: null,
    bgImageUrl: null,
  },
  activeProps: {},
  mode: "edit",
  zoomRatio: 2,
  commonDetails: {
    [ELEMENT_TYPES.text]: {
      [ElementStylesTypes.fontSize]: 10,
      [ElementStylesTypes.lineHeight]: 10,
    },
    [ELEMENT_TYPES.image]: {},
    [ELEMENT_TYPES.box]: {
      background: "red",
      [ElementStylesTypes.lineHeight]: 10,
    },
    [ELEMENT_TYPES.qrCode]: {},
    [ELEMENT_TYPES.svg]: {},
    [ELEMENT_TYPES.barCode]: {},
    [ELEMENT_TYPES.sign]: {}
  },
  activeDraggable: null,
  background: {
    type: "color",
    color: "white",
  },
  getGoogleFontStatus: STATUS.NOT_STARTED,
  googleFonts: [],
  multiPages: true,
  currentPage: 1,
  maximumPages: 1,
  templatePages: [],
  getLogicOptionFieldValue: async (s, v) =>
    [] as LogicOptionsContextType["options"]["data"],
  setGetLogicOptionFieldValue: (callback) => {
    set({ getLogicOptionFieldValue: callback });
  },

  createHistory: () => {
    const items = get().items;
    const history = get().history;
    set({
      history: [
        ...history,
        {
          items: structuredClone(items),
          background: get().background,
          page: get().currentPage,
        },
      ],
    });
  },
  setPageDetails: (payload) => {
    set({
      pageDetails: {
        ...get().pageDetails,
        ...payload,
      },
    });
  },
  setBackground: (payload) => {
    get().createHistory();
    set({
      background: {
        ...get().background,
        color: payload.color,
        type: payload.type,
        image: payload.image,
      },
    });
  },
  setItemsAction: (payload) => {
    set({ items: payload ?? {} });
  },
  setAllItemsAction: (payload) => {
    get().createHistory();
    set({
      allItems: payload ?? [],
      items: payload
        .filter((i) => i.page === get().currentPage)
        .reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
    });
  },
  addItemAction: (payload) => {
    const newItemData: EditorItem = {
      ...payload,
      order: 0,
      ...get().getDefaultDetails(payload.type),
      h: payload.type === ELEMENT_TYPES.text ? 18 : payload.h,
      id: createKey(),
      page: get().currentPage,
    };
    let previousData = get().items;
    let newItems = orderBy(Object.values(previousData), (item) => item.order)
      .map((item, index) => ({ ...item, order: index + 1 }))
      .reduce(
        (acc, item) => ({ ...acc, [item.id]: item }),
        {}
      ) as EditorDndStore["items"];
    newItems[newItemData.id] = {
      ...newItemData,
      order: Object.values(newItems).length + 1,
    };
    get().createHistory();
    set({ items: newItems, activeDraggable: newItemData.id });
  },
  addItemPropAction: (payload) => {
    let previousData = get().items;
    let itemData = previousData[payload.id];
    previousData[payload.id] = {
      ...itemData,
      ...payload.props,
    };

    if (itemData?.itemName === LANYARD_ITEMS_TYPES.mainFront) {
      let backData = find(
        previousData,
        (i) => i.itemName === LANYARD_ITEMS_TYPES.mainBack
      );
      if (backData)
        previousData[backData.id] = {
          ...backData,
          ...payload.props,
        };
    } else if (itemData?.itemName === KEYCHAIN_ITEM_TYPES.mainFront) {
      let backData = find(
        previousData,
        (i) => i.itemName === KEYCHAIN_ITEM_TYPES.mainBack
      );
      if (backData)
        previousData[backData.id] = {
          ...backData,
          ...payload.props,
        };
    }
    get().createHistory();
    set({ items: { ...previousData }, activeProps: {} });
  },
  addActiveItemPropAction: (props) => {
    const activeItem = get().activeDraggable;
    if (activeItem) {
      get().addItemPropAction({
        id: activeItem,
        props,
      });
    }
  },
  addActiveItemAction: (payload) => {
    set({
      activeDraggable: payload,
    });
  },
  addActiveItemPropsAction: (payload) => {
    set({ activeProps: payload });
  },

  deleteItem: (id) => {
    let itemsDetails = get().items;
    const activeItem = get().activeDraggable;
    if (itemsDetails[id]) {
      itemsDetails = omit(itemsDetails, id);
      get().createHistory();
      if (activeItem && activeItem === id) {
        set({ activeDraggable: null });
      }
      let newItems = orderBy(Object.values(itemsDetails), (item) => item.order)
        .map((item, index) => ({ ...item, order: index + 1 }))
        .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});
      set({ items: newItems });
    }
  },
  changeMode: (m) => {
    set({ mode: m });
  },
  setZoomRatio: (r) => {
    set({ zoomRatio: Math.max(0.1, r) });
  },

  getDefaultDetails: (type) => {
    return get().commonDetails[type];
  },

  setDefaultDetails: (type, newData) => {
    let defaultDetails = get().commonDetails;
    defaultDetails[type] = Object.assign({}, defaultDetails[type], newData);
    set({ commonDetails: defaultDetails });
  },

  getGoogleFonts: async () => {
    const getGoogleFontStatus = get().getGoogleFontStatus;
    if (
      getGoogleFontStatus === STATUS.SUCCESS ||
      getGoogleFontStatus === STATUS.FETCHING
    )
      return;
    set({ getGoogleFontStatus: STATUS.FETCHING });
    const googleFonts = "https://www.googleapis.com/webfonts/v1/webfonts";

    const GOOGLE_FONT_API_KEY = "AIzaSyAeTi2cWrx9ewzHi3MQs9Am7FBuBpApwK4"; //process.env.NEXT_PUBLIC_GOOGLE_FONTS_KEY; // Ref : https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables#bundling-environment-variables-for-the-browser
    const data = await axios.get<{
      items: EditorDndStore["googleFonts"];
      kind: string;
    }>(googleFonts, {
      params: {
        key: GOOGLE_FONT_API_KEY,
      },
    });
    if (data.status === 200) {
      const previousFonts = get().googleFonts;
      set({
        googleFonts: [...data.data.items, ...previousFonts.filter(s => s.isCustom)],
        getGoogleFontStatus: STATUS.SUCCESS,
      });
    } else {
      set({ getGoogleFontStatus: STATUS.FAILED });
    }
  },
  setGoogleFonts: (fonts) => {
    const previousFonts = get().googleFonts;
    set({ googleFonts: uniqBy(concat(fonts, previousFonts), f => f.files.regular) })
  },
  setFonts: (fonts) => set({ currentFonts: fonts }),
  selectFontFamily: (
    fontFamily: EditorDndStore["googleFonts"][0],
    itemId: EditorItem["id"]
  ) => {
    const item = get().items[itemId];
    const fonts = get().currentFonts;
    if (!fonts.find((f) => f.url === fontFamily.files.regular)) {
      set({
        currentFonts: [
          ...fonts,
          {
            name: fontFamily.family,
            url: fontFamily.files.regular,
          },
        ],
      });
    }
    get().addItemPropAction({
      id: itemId,
      props: {
        fontFamily: fontFamily.family,
      },
    });
  },
  /* context menu options */
  sendItemToBack: (itemKey) => {
    let itemsData = get().items;
    const itemDetails = get().items[itemKey];
    const itemOrder = isNaN(itemDetails.order) === true ? 1 : itemDetails.order;
    const newItemsData = Object.values(itemsData)
      .map((item) =>
        item.order === itemOrder
          ? { ...item, order: 1 }
          : item.order < itemOrder
            ? { ...item, order: item.order + 1 }
            : item
      )
      .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});
    get().createHistory();
    set({ items: newItemsData });
  },

  sendItemToBackward: (itemKey) => {
    let itemsData = get().items;
    const itemDetails = get().items[itemKey];
    const itemOrder = isNaN(itemDetails.order) === true ? 1 : itemDetails.order;
    if (itemOrder == 1) return;
    const newItemsData = Object.values(itemsData)
      .map((item) =>
        item.order === itemOrder
          ? { ...item, order: itemOrder - 1 }
          : item.order === itemOrder - 1
            ? { ...item, order: itemOrder }
            : item
      )
      .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});
    get().createHistory();
    set({ items: newItemsData });
  },

  sendItemToFront: (itemKey) => {
    let itemsData = get().items;
    const itemDetails = get().items[itemKey];
    const maxOrder = Object.values(itemsData).length;
    const itemOrder = isNaN(itemDetails.order) === true ? 1 : itemDetails.order;
    if (itemOrder == maxOrder) return;
    const newItemsData = Object.values(itemsData)
      .map((item) =>
        item.order === itemOrder
          ? { ...item, order: maxOrder }
          : item.order > itemOrder
            ? { ...item, order: item.order - 1 }
            : item
      )
      .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});

    get().createHistory();
    set({ items: newItemsData });
  },

  sendItemToForward: (itemKey) => {
    let itemsData = get().items;
    const itemDetails = get().items[itemKey];
    const maxOrder = Object.values(itemsData).length;
    const itemOrder = isNaN(itemDetails.order) === true ? 1 : itemDetails.order;
    if (itemOrder == maxOrder) return;
    const newItemsData = Object.values(itemsData)
      .map((item) =>
        item.order === itemOrder
          ? { ...item, order: itemOrder + 1 }
          : item.order === itemOrder + 1
            ? { ...item, order: itemOrder }
            : item
      )
      .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});

    get().createHistory();
    set({ items: newItemsData });
  },

  setTemplateBackgrounds: (payload) => {
    set({ templateBackgrounds: payload });
  },
  setTemplateImages: (payload) => {
    set({ templateImages: payload });
  },
  setAttributes: (payload) => {
    set({ attributes: payload });
  },

  handleKeyPressed: (code, isShiftKeyPressed, isCtrlKeyPressed) => {
    const activeDraggable = get().activeDraggable;
    const items = get().items;
    const activeItem = activeDraggable ? items[activeDraggable] : null;
    if (code === "Delete") {
      if (activeDraggable) get().deleteItem(activeDraggable);
    } else if (code === "Tab") {
      const orderedItems = orderBy(
        orderBy(Object.values(items), (item) => item.x),
        (item) => item.y
      );
      const currentIndex = orderedItems.findIndex(
        (item) => item.id === activeDraggable
      );
      const nextIndex = isShiftKeyPressed
        ? currentIndex === 0
          ? orderedItems.length - 1
          : currentIndex - 1
        : currentIndex + 1 === orderedItems.length
          ? 0
          : currentIndex + 1;
      set({ activeDraggable: orderedItems[nextIndex].id });
    } else if (code === "KeyC" && isCtrlKeyPressed) {
      if (activeItem)
        set({
          copyElement: activeItem,
        });
    } else if (code === "KeyV" && isCtrlKeyPressed) {
      const copyElement = get().copyElement;
      if (copyElement) {
        get().addItemAction({
          ...omit(copyElement, "id"),
          x: copyElement.x + 10,
          y: copyElement.y + 10,
        });
      }
    } else if (code === "KeyZ") {
      const history = get().history.filter((h) => h.page === get().currentPage);
      if (history.length > 0) {
        const lastItem = history[history.length - 1];
        set({
          ...lastItem,
          history: history.slice(0, history.length - 1),
        });
      }
    } else if (code === "Equal" && isCtrlKeyPressed) {
      const zoomRatio = get().zoomRatio;
      get().setZoomRatio(zoomRatio + 0.1);
    } else if (code === "Minus" && isCtrlKeyPressed) {
      const zoomRatio = get().zoomRatio;
      get().setZoomRatio(zoomRatio - 0.1);
    } else {
      if (
        !activeItem ||
        ![
          KeyboardCode.Right,
          KeyboardCode.Left,
          KeyboardCode.Up,
          KeyboardCode.Down,
        ].includes(code as KeyboardCode)
      )
        return;
      const newItemProps = {
        x: activeItem.x,
        y: activeItem.y,
        w: activeItem.w,
        h: activeItem.h,
      };
      let delta = isCtrlKeyPressed ? 20 : 2;
      switch (code) {
        case KeyboardCode.Right:
          if (isShiftKeyPressed) {
            newItemProps.w = activeItem.w + delta;
          } else {
            newItemProps.x = newItemProps.x + delta;
          }
          break;
        case KeyboardCode.Left:
          if (isShiftKeyPressed) {
            newItemProps.w = newItemProps.w - delta;
          } else {
            newItemProps.x = newItemProps.x - delta;
          }
          break;
        case KeyboardCode.Down:
          if (isShiftKeyPressed) {
            newItemProps.h = newItemProps.h + delta;
          } else {
            newItemProps.y = newItemProps.y + delta;
          }
          break;
        case KeyboardCode.Up:
          if (isShiftKeyPressed) {
            newItemProps.h = newItemProps.h - delta;
          } else {
            newItemProps.y = newItemProps.y - delta;
          }
          break;
      }
      get().addActiveItemPropAction({
        x: newItemProps.x,
        y: newItemProps.y,
        h: newItemProps.h,
        w: newItemProps.w,
      });
    }
  },

  setCurrentPage: (page) => {
    const allowMultiplePages = get().multiPages;
    if (allowMultiplePages) {
      const updatedJSON = get().saveCurrentPageItems();
      console.log("updatedJSONupdatedJSON", updatedJSON, get().allItems);
      const newItems = updatedJSON.filter((item) => item.page === page);
      set({
        items: newItems.reduce(
          (acc, item) => ({ ...acc, [item.id]: item }),
          {}
        ),
      });
      const pageDetails = get().templatePages.find((p) => p.pageNo === page);
      if (pageDetails) {
        get().setPageDetails(pageDetails);
        get().setBackground({
          type: pageDetails.bgColor
            ? "color"
            : pageDetails.bgImageUrl
              ? "template"
              : "color",
          color: pageDetails.bgColor,
          image: pageDetails.bgImageUrl,
        });
      }
    }
    set({ currentPage: page });
  },

  saveCurrentPageItems: () => {
    const items = get().items;
    const multiPages = get().multiPages;
    const currentPage = get().currentPage;
    let templateJson = Object.values(items);
    if (multiPages) {
      let newItems = get().allItems.filter((item) => item.page !== currentPage);
      newItems = orderBy(
        [...newItems, ...Object.values(templateJson)],
        ["page", "order"]
      );
      templateJson = newItems;
      let newPageDetails = get().templatePages.map((p) =>
        p.pageNo === currentPage
          ? {
            ...get().pageDetails,
            bgColor: get().background.color ?? null,
            bgImageUrl: get().background.image ?? null,
          }
          : p
      );
      newPageDetails = newPageDetails.map((p, index) => ({
        ...p,
        pageNo: index + 1,
      }));
      set({ allItems: newItems, templatePages: newPageDetails });
    }
    return templateJson;
  },

  calculateMaxPages: () => {
    const templatePages = get().templatePages;
    set({ maximumPages: templatePages?.length ?? 1 });
  },
  addNewPage: (pageNumber) => {
    const allowMultiplePages = get().multiPages;
    if (allowMultiplePages) {
      get().saveCurrentPageItems();
      const newPageDetail = getNewPageDetails(pageNumber, get().pageDetails);
      const templatePages = orderBy(
        concat(
          get().templatePages.map((page) =>
            page.pageNo >= pageNumber
              ? { ...page, pageNo: page.pageNo + 1 }
              : page
          ),
          newPageDetail
        ),
        "pageNo"
      );
      const allItems = get().allItems.map((item) =>
        item.page >= pageNumber ? { ...item, page: item.page + 1 } : item
      );
      set({
        allItems,
        templatePages,
      });
      get().calculateMaxPages();
      get().setCurrentPage(pageNumber);
    }
  },
  deletePage: () => {
    const currentPage = get().currentPage;
    const allowMultiplePages = get().multiPages;
    if (allowMultiplePages) {
      let newItems = get()
        .allItems.filter((item) => item.page !== currentPage)
        .map((item) => {
          return item.page > currentPage
            ? { ...item, page: item.page - 1 }
            : item;
        });
      let newPages = get()
        .templatePages.filter((page) => page.pageNo !== currentPage)
        .map((page, index) => ({
          ...page,
          pageNo: page.pageNo > currentPage ? page.pageNo - 1 : page.pageNo,
        }));
      set({ items: {}, allItems: newItems, templatePages: newPages });
    }
    set({ currentPage: 1 });
    get().calculateMaxPages();
    get().setCurrentPage(1);
  },
  setTemplatePages: (payload) => {
    const activePageDetails = payload.find(
      (p) => p.pageNo === get().currentPage
    );
    set({
      maximumPages: payload.length,
      templatePages: payload,
      pageDetails: activePageDetails,
      background: {
        type: activePageDetails?.bgColor ? "color" : "template",
        color: activePageDetails?.bgColor,
        image: activePageDetails?.bgImageUrl,
      },
    });
  },
  setTemplateType: (type) => {
    set({ templateType: type });
  },
  setCustomAttribute: (data) => {
    set({ customAttributes: data });
  },
  addCustomAttribute: (data) => {
    const prevAttributes = get().customAttributes;
    set({ customAttributes: [...prevAttributes, data] });
  },
  getUpdateTemplate: () => {
    get().saveCurrentPageItems();
    return {
      items: get().allItems,
      pages: orderBy(get().templatePages, "pageNo"),
      fonts: get().currentFonts,
      templateType: get().templateType,
      customAttributes: get().customAttributes
    };
  },
}));

const getNewPageDetails = (
  pageNumber: number,
  defaultPage?: EditorDndStore["pageDetails"]
) => {
  return {
    pageNo: pageNumber,
    pageBorderWidth: null,
    pageBorderColor: null,
    pageMarginTop: null,
    pageMarginBottom: null,
    pageMarginLeft: null,
    pageMarginRight: null,
    width: parseFloat(convertMMToPx(53.98)),
    height: parseFloat(convertMMToPx(85.6)),
    bgColor: null,
    bgImageUrl: null,
    ...(defaultPage ? defaultPage : {}),
  };
};
