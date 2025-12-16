import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { type CSSProperties } from "react";
import { accessibleOnClick } from "~/utills";
import { EditorItemPreview } from "./editorItems";
import { Resizer } from "./Resizer";
import { ELEMENT_TYPES } from "./schema";
import { useDndStore } from "./store/dndStore";
import type { EditorItem } from  './schema'
import { ElementStylesTypes } from "./constant/common";
export type EditorElementProps = {
  notDraggable?: boolean;
  onClick: (id: EditorItem["id"]) => void;
  id: EditorItem["id"];
};

const EditorElementDetail = (props: EditorElementProps) => {
  const { notDraggable, id, onClick } = props;
  const item = useDndStore((s) => s.items[id]);
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const activeProps = useDndStore((s) => s.activeProps);
  const zoomRatio = useDndStore((s) => s.zoomRatio);
  const addItemPropAction = useDndStore((s) => s.addItemPropAction);

  const active = activeDraggable === item.id;
  const activeDelta = active ? activeProps : null;

  const {
    activatorEvent,
    active: activeNode,
    attributes,
    listeners,
    transform,
  } = useDraggable({
    disabled: notDraggable,
    id: id,
  });

  const rotateDeg = item.rotate ? item.rotate : null;
  const style = {
    transform: CSS.Translate.toString(
      transform !== null
        ? {
            x: (transform?.x) / zoomRatio, // if item is roated 90 deg than chang x to y
            y: (transform?.y) / zoomRatio,
            scaleX: 1,
            scaleY: 1,
          }
        : null
    ),
  };

  const w = item.w + ((active ? activeDelta?.x : 0) || 0);
  const h = item?.h + ((active ? activeDelta?.y : 0) || 0);
  const fontSize =
    item.type === ELEMENT_TYPES.text
      ? (item.fontSize ?? 0) * (h / item.h)
      : item.fontSize;

  const onEditComplete = (text: EditorItem["name"]) => {
    addItemPropAction({
      id: item.id,
      props: {
        name: text,
      },
    });
  };

  return (
    <div>
      <div
        {...accessibleOnClick((e) => {
          onClick(id);
        })}
        style={
          {
            width: w,
            height: h,
            position: "absolute",
            transformOrigin: "top left",
            left: item.x + "px",
            top: item.y + "px",
            ...style,
            "--translate-x": `${transform?.x ? transform.x / 3 : 0}px`,
            "--translate-y": `${transform?.y ? transform.y / 3 : 0}px`,
          } as CSSProperties
        }
      >
        <EditorItemPreview
          w={w}
          h={h}
          item={{ ...item, fontSize: fontSize }}
          listeners={listeners}
          attributes={attributes}
          rotateDeg={rotateDeg}
          onEditComplete={onEditComplete}
        ></EditorItemPreview>
        {active ? <Resizer rotateDeg={rotateDeg} id={id} />: null}
      </div>
    </div>
  );
};

export const EditorElement = EditorElementDetail; 
