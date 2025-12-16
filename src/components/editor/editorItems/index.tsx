import type { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { useState, type FocusEventHandler, type HTMLAttributes } from "react";
import { ElementStylesTypes } from "../constant/common";
import type { EditorItem } from "../schema";
import { EditorItemContent } from "./EditorItemContent";

type EditorItemPreviewProps = {
  w?: number;
  h?: number;
  item: EditorItem;
  setElementRef?: (element: HTMLDivElement | null) => void;
  active?: boolean;
  rotateDeg?: number | null;
  listeners?: SyntheticListenerMap;
  attributes?: HTMLAttributes<HTMLDivElement>;
  children?: React.ReactNode;
  onEditComplete: (text: EditorItem["name"]) => void;
};

export const EditorItemPreview = ({
  w,
  h,
  item,
  setElementRef,
  active,
  rotateDeg,
  listeners,
  attributes,
  children,
  onEditComplete,
}: EditorItemPreviewProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleBlur: FocusEventHandler<HTMLDivElement> = (e) => {
    onEditComplete(e.target.innerText);
    setIsEditing(false);
  };

  return (
    <div>
      <div
        ref={(e) => {
          setElementRef?.(e);
        }}
        key={isEditing ? 1 : 2}
        onDoubleClick={() => setIsEditing(true)}
        onBlur={handleBlur}
        style={{
          width: w + "px",
          height: h + "px",
          overflow: "hidden",
          backgroundColor: item.background ?? undefined,
          backgroundImage: item.backgroundImage ?? undefined,
          color: item.color ?? undefined,
          fontWeight: item[ElementStylesTypes.bold] ? "bold" : "normal",
          textDecoration: item[ElementStylesTypes.underline]
            ? "underline"
            : undefined,
          justifyContent: item[ElementStylesTypes.hAlign] ?? undefined,
          alignItems: item[ElementStylesTypes.vAlign] ?? undefined,
          textAlign:
            item[ElementStylesTypes.hAlign] === "center" ? "center" : "left",
          lineHeight: item[ElementStylesTypes.lineHeight]
            ? item[ElementStylesTypes.lineHeight] + "px"
            : undefined,
          fontSize: item[ElementStylesTypes.fontSize]
            ? item[ElementStylesTypes.fontSize] + "px"
            : undefined,
          borderTopLeftRadius: item[ElementStylesTypes.borderTopLeftRadius]
            ? item[ElementStylesTypes.borderTopLeftRadius] + "px"
            : undefined,
          borderTopRightRadius: item[ElementStylesTypes.borderTopRightRadius]
            ? item[ElementStylesTypes.borderTopRightRadius] + "px"
            : undefined,
          borderBottomLeftRadius: item[
            ElementStylesTypes.borderBottomLeftRadius
          ]
            ? item[ElementStylesTypes.borderBottomLeftRadius] + "px"
            : undefined,
          borderBottomRightRadius: item[
            ElementStylesTypes.borderBottomRightRadius
          ]
            ? item[ElementStylesTypes.borderBottomRightRadius] + "px"
            : undefined,
          paddingLeft: item[ElementStylesTypes.paddingLeft]
            ? item[ElementStylesTypes.paddingLeft] + "px"
            : undefined,
          paddingRight: item[ElementStylesTypes.paddingRight]
            ? item[ElementStylesTypes.paddingRight] + "px"
            : undefined,
          paddingBottom: item[ElementStylesTypes.paddingBottom]
            ? item[ElementStylesTypes.paddingBottom] + "px"
            : undefined,
          paddingTop: item[ElementStylesTypes.paddingTop]
            ? item[ElementStylesTypes.paddingTop] + "px"
            : undefined,
          fontFamily: item[ElementStylesTypes.fontFamily]
            ? item[ElementStylesTypes.fontFamily]
            : undefined,
          borderTopWidth: item[ElementStylesTypes.border_t_w]
            ? item[ElementStylesTypes.border_t_w] + "px"
            : undefined,
          borderBottomWidth: item[ElementStylesTypes.border_b_w]
            ? item[ElementStylesTypes.border_b_w] + "px"
            : undefined,
          borderLeftWidth: item[ElementStylesTypes.border_l_w]
            ? item[ElementStylesTypes.border_l_w] + "px"
            : undefined,
          borderRightWidth: item[ElementStylesTypes.border_r_w]
            ? item[ElementStylesTypes.border_r_w] + "px"
            : undefined,
          borderTopColor: item[ElementStylesTypes.border_t_c] ?? undefined,
          borderBottomColor: item[ElementStylesTypes.border_b_c] ?? undefined,
          borderLeftColor: item[ElementStylesTypes.border_l_c] ?? undefined,
          borderRightColor: item[ElementStylesTypes.border_r_c] ?? undefined,
          borderTopStyle: item[ElementStylesTypes.borderTopStyle]
            ? item[ElementStylesTypes.borderTopStyle]
            : undefined,
          borderRightStyle: item[ElementStylesTypes.borderRightStyle]
            ? item[ElementStylesTypes.borderRightStyle]
            : undefined,
          borderBottomStyle: item[ElementStylesTypes.borderBottomStyle]
            ? item[ElementStylesTypes.borderBottomStyle]
            : undefined,
          borderLeftStyle: item[ElementStylesTypes.borderLeftStyle]
            ? item[ElementStylesTypes.borderLeftStyle]
            : undefined,

          backgroundSize: item[ElementStylesTypes.backgroundSize] ?? "cover",
          backgroundRepeat: item[ElementStylesTypes.backgroundRepeat]
            ? "repeat"
            : "no-repeat",
          backgroundPosition:
            item[ElementStylesTypes.backgroundPosition] ?? "center",
          transformOrigin:
            item[ElementStylesTypes.transformOrigin] ?? "top left",
          transform: `rotate(${rotateDeg ?? 0}deg) translateY(${
            item[ElementStylesTypes.translateY] ?? 0
          }px)`,
          whiteSpace: "pre-wrap",
          zIndex: active ? 10 : undefined,
        }}
        className="focus:outline-none"
        data-itemkey={item.id}
        contentEditable={isEditing}
        {...listeners}
        {...attributes}
      >
        {children}
        <EditorItemContent w={w} h={h} item={item} />
      </div>
    </div>
  );
};
