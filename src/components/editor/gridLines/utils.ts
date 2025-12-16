import type { Coordinates } from "@dnd-kit/core/dist/types";
import filter from "lodash/filter";
import find from "lodash/find";
import orderBy from "lodash/orderBy";
import { type EditorItem } from "../schema";

export type GetClosestElementProps = {
  items: Record<string, EditorItem>;
  zoomRatio: number;
  filteredItems?: EditorItem[];
  focusElementId: EditorItem["id"];
  transform?: Coordinates | null;
};

export type GetClosestElement = {
  focusElementId: string;
  right: number | undefined;
  left: number | null;
  top: number | null;
  topDistance: number | null;
  bottom: number | undefined;
  bottomDropElementYPosition: number | null;
  bottomDistance: number | null;
  rightDropElementXPosition: number | null;
  leftDistance: number | null;
  rightDistance: number | null;
};

export const getClosestElement = ({
  items,
  zoomRatio,
  filteredItems,
  focusElementId,
  transform,
}: GetClosestElementProps): GetClosestElement => {
  if (!filteredItems) {
    filteredItems = filter(items, (i) => i.id !== focusElementId);
  }
  let focusElement = (find(items, (item) => item.id === focusElementId) ??
    {}) as EditorItem & {
    updateX: number;
    updateY: number;
  };
  if (transform && focusElement) {
    focusElement = { ...focusElement };
    focusElement.updateX = focusElement.x + transform.x / zoomRatio;
    focusElement.updateY = focusElement.y + transform.y / zoomRatio;
  } else {
    focusElement.updateX = focusElement.x;
    focusElement.updateY = focusElement.y;
  }

  const distanceForLeftElement = 8;
  const distanceForTopElement = 8;
  const distanceForRightElement = 8;
  const distanceForBottomElement = 8;

  const closesLeftElement = focusElement
    ? find(
        orderBy(filteredItems, "x", ["desc"]),
        (item) =>
          (focusElement.updateX - item.x >= 0 &&
            focusElement.updateX - item.x < distanceForLeftElement) ||
          (focusElement.updateX - item.x - item.w >= 0 &&
            focusElement.updateX - item.x - item.w < distanceForLeftElement)
      )
    : null;
  const closesRightElement = focusElement
    ? find(orderBy(filteredItems, "x", ["asc"]), (item) => {
        return (
          item.x - (focusElement.updateX + focusElement.w) >= 0 &&
          item.x - (focusElement.updateX + item.w) < distanceForRightElement
        );
      })
    : null;
  const closesTopElement = focusElement
    ? find(
        orderBy(filteredItems, "y", ["desc"]),
        (item) =>
          (focusElement.updateY - item.y >= 0 &&
            focusElement.updateY - item.y < distanceForTopElement) ||
          (focusElement.updateY - item.y - item.h >= 0 &&
            focusElement.updateY - item.y - item.h < distanceForTopElement)
      )
    : null;
  const closestBottomElement = focusElement
    ? find(
        orderBy(filteredItems, "y", ["asc"]),
        (item) =>
          item.y - (focusElement.updateY + focusElement.h) >= 0 &&
          item.y - (focusElement.updateY + item.h) < distanceForBottomElement
      )
    : null;

  const onTopOfElements = filter(filteredItems, (item) => {
    const topLeftXPosition = item.x;
    const topRightXPosition = item.x + item.w;
    return (
      focusElement.updateX >= topLeftXPosition &&
      focusElement.updateX <= topRightXPosition &&
      focusElement.updateY >= item.y &&
      focusElement.updateY <= item.y + item.h
    );
  });

  let data = {
    focusElementId,
    right: closesRightElement?.x,
    left: closesLeftElement
      ? closesLeftElement?.x + closesLeftElement?.w <= focusElement.updateX
        ? closesLeftElement?.x + closesLeftElement?.w
        : closesLeftElement?.x
      : null,
    top: closesTopElement
      ? closesTopElement?.y + closesTopElement?.h <= focusElement.updateY
        ? closesTopElement?.y + closesTopElement?.h
        : closesTopElement?.y
      : null,
    topDistance: closesTopElement
      ? closesTopElement?.y + closesTopElement?.h <= focusElement.updateY
        ? focusElement.updateY - closesTopElement.y - closesTopElement?.h
        : focusElement.updateY - closesTopElement.y
      : null,
    bottom: closestBottomElement?.y,
    bottomDropElementYPosition: closestBottomElement
      ? closestBottomElement?.y - focusElement.h
      : null,
    bottomDistance: closestBottomElement
      ? closestBottomElement.y - (focusElement.updateY + focusElement.h)
      : null,
    rightDropElementXPosition: closesRightElement
      ? closesRightElement?.x - focusElement.w
      : null,
    leftDistance: closesLeftElement
      ? closesLeftElement?.x + closesLeftElement?.w <= focusElement.updateX
        ? focusElement.updateX - closesLeftElement.x - closesLeftElement.w
        : focusElement.updateX - closesLeftElement.x
      : null,
    rightDistance: closesRightElement
      ? closesRightElement.x - (focusElement.updateX + focusElement.w)
      : null,
  };
  return data;
};

export const getTotalDigits = (num: number) => {
  return Math.floor(Math.log10(num)) + 1;
};
