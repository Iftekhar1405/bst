import type { ReactNode } from "react";
import {
  IoColorPalette,
  IoColorPaletteOutline,
  IoShapes,
  IoShapesOutline,
} from "react-icons/io5";
import { PiImagesFill, PiImagesLight } from "react-icons/pi";
import { RiLayoutMasonryFill, RiLayoutMasonryLine } from "react-icons/ri";

export const SidebarTabs = {
  Elements: "elements",
  Background: "background",
  Images: "images",
  Layout: "layout",
} as const;
export type SidebarTabs = (typeof SidebarTabs)[keyof typeof SidebarTabs];

export const SidebarItemDetails: Record<
  SidebarTabs,
  {
    title: string;
    icon: ReactNode;
    filled: ReactNode;
  }
> = {
  [SidebarTabs.Elements]: {
    title: "Elements",
    icon: <IoShapesOutline size={25} />,
    filled: <IoShapes size={25} />,
  },
  [SidebarTabs.Background]: {
    title: "Background",
    icon: <IoColorPaletteOutline size={25} />,
    filled: <IoColorPalette size={25} />,
  },
  [SidebarTabs.Images]: {
    title: "Images",
    icon: <PiImagesLight size={25} />,
    filled: <PiImagesFill size={25} />,
  },
  [SidebarTabs.Layout]: {
    title: "Layout",
    icon: <RiLayoutMasonryLine size={25} />,
    filled: <RiLayoutMasonryFill size={25} />,
  },
};

// Ref: https://www.sitepoint.com/javascript-generate-lighter-darker-color/
export const shadeColor = (hex: string, lum: number) => {
  // validate hex string
  hex = String(hex).replace(/[^0-9a-f]/gi, "");
  if (hex.length < 6) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  lum = lum || 0;

  // convert to decimal and change luminosity
  var rgb = "#",
    c,
    i;
  for (i = 0; i < 3; i++) {
    c = parseInt(hex.substr(i * 2, 2), 16);
    c = Math.round(Math.min(Math.max(0, c + c * lum), 255)).toString(16);
    rgb += ("00" + c).substr(c.length);
  }

  return rgb;
};
