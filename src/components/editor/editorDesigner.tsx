import {
  DndContext,
  MouseSensor,
  TouchSensor,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { Coordinates, DragEndEvent } from "@dnd-kit/core/dist/types";
import concat from "lodash/concat";
import orderBy from "lodash/orderBy";
import round from "lodash/round";
import split from "lodash/split";
import { useEffect, useMemo, type MouseEvent, type ReactNode } from "react";
import { ActiveItemAction } from "./activeItemAction";
import { EditorElement } from "./EditorElement";
import { FontFamilyWrapper } from "./fontFamilWrapper";
import { GridLines } from "./gridLines";
import { getClosestElement } from "./gridLines/utils";
import { MarginBox } from "./marginBox";
import type { EditorContext } from "./providers/editorProvider";
import { ScaleLines } from "./scaleLines";
import { CertificateType, ELEMENT_TYPES, type EditorItem } from "./schema";
import { SelectPage } from "./selectPage";
import {
  KeyboardListeningKeys,
  useDndStore,
  type EditorDndStore,
} from "./store/dndStore";
import { ZoomContainer } from "./zoomContainer";
import type { CustomAttributeType } from "~/schema";

export type EditorDesignerProps = {
  externalItems?: EditorItem[];
  rotate?: boolean;
  hideHorizontalScroll?: boolean;
  templatePageDetails: EditorDndStore["pageDetails"];
  provider: EditorContext;
  onSaveTemplate: (data: {
    items: EditorDndStore["allItems"];
    pages: EditorDndStore["templatePages"];
    fonts: EditorDndStore["currentFonts"];
    templateType: CertificateType;
    customAttributes: CustomAttributeType[]
  }) => void;
};

export const EditorDesigner = (props: EditorDesignerProps) => {
  const handleKeyPressed = useDndStore((s) => s.handleKeyPressed);
  if (!props.templatePageDetails) return null;
  const getUpdateTemplate = useDndStore((s) => s.getUpdateTemplate);

  const currentFonts = useDndStore((s) => s.currentFonts);
  useEffect(() => {
    const handleKeyEvent = (e: KeyboardEvent) => {
      const targetElement = e.target as HTMLElement;
      if (
        targetElement.contentEditable === "true" ||
        targetElement.nodeName === "INPUT"
      )
        return;
      const code = e.code;
      const isListeningKey =
        KeyboardListeningKeys[code as keyof typeof KeyboardListeningKeys];
        if (
        !(
          isListeningKey &&
          isListeningKey.ctrlKey.includes(e.ctrlKey) &&
          isListeningKey.shiftKey.includes(e.shiftKey)
        )
      )
        return;
      e.stopPropagation();
      e.preventDefault();
      if (code === "KeyS" && e.ctrlKey) {
        props.onSaveTemplate(getUpdateTemplate());
      } else {
        handleKeyPressed(e.code, e.shiftKey, e.ctrlKey);
      }
    };
    window.addEventListener("keydown", handleKeyEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyEvent);
    };
  }, [getUpdateTemplate]);

  return (
    <div className="h-full w-full relative">
      <ScaleLines />
      <ZoomContainer>
        <div
          style={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px 0px",
            height: "100%",
          }}
        >
          <FontFamilyWrapper fonts={currentFonts}>
            <EditorDesignerBoard {...props} />
          </FontFamilyWrapper>
        </div>
      </ZoomContainer>
      <SelectPage />
      <ActiveItemAction />
    </div>
  );
};

const EditorDesignerBoard = ({
  externalItems,
  rotate,
  hideHorizontalScroll,
  templatePageDetails,
}: EditorDesignerProps) => {
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const items = useDndStore((s) => s.items);
  const pageDetails = useDndStore((s) => s.pageDetails);
  const addItemPropAction = useDndStore((s) => s.addItemPropAction);
  const addActiveItemAction = useDndStore((s) => s.addActiveItemAction);
  const addActiveItemPropsAction = useDndStore(
    (s) => s.addActiveItemPropsAction
  );
  const zoomRatio = useDndStore((s) => s.zoomRatio);
  const mode = useDndStore((s) => s.mode);
  const background = useDndStore((s) => s.background);

  const activeItem = activeDraggable ? items[activeDraggable] : null;

  // anchor k liye
  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: { distance: 10 },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { distance: 10 },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  const setActiveDraggable = (id: EditorDndStore["activeDraggable"]) => {
    addActiveItemAction(id);
  };
  const isActiveItemRotated270 = activeItem?.rotate
    ? activeItem.rotate === 270
    : false; // TODO : use more solid logic .
  const isActiveItemRotated180 = activeItem?.rotate
    ? activeItem.rotate === 180
    : false; // TODO : use more solid logic .
  const isActiveItemRotated90 = activeItem?.rotate
    ? activeItem.rotate === 90
    : false; // TODO : use more solid logic .

  const setActiveDelta = (delta: Coordinates) => {
    const deltaX = isActiveItemRotated180
      ? delta.y
      : isActiveItemRotated90 || isActiveItemRotated270
      ? delta.y
      : delta.x;
    const deltaY = isActiveItemRotated180
      ? delta.x * -1
      : isActiveItemRotated90 || isActiveItemRotated270
      ? delta.x * -1
      : delta.y;
    addActiveItemPropsAction({ x: deltaX / zoomRatio, y: deltaY / zoomRatio });
  };
  const addItemProperties = (
    id: EditorItem["id"],
    props: Partial<EditorItem>
  ) => {
    addItemPropAction({
      id,
      props,
    });
  };
  const itemResizeEvent = (id: EditorItem["id"], delta: Coordinates) => {
    const splitted = split(id, "_");
    const itemId = splitted[1];
    const item = items[itemId];
    const deltaX = isActiveItemRotated270
      ? delta.y * -1
      : isActiveItemRotated180
      ? delta.x * -1
      : isActiveItemRotated90
      ? delta.y
      : delta.x;
    const deltaY = isActiveItemRotated270
      ? delta.x
      : isActiveItemRotated180
      ? delta.y * -1
      : isActiveItemRotated90
      ? delta.x * -1
      : delta.y;
    const w = (item?.w || 0) + deltaX;
    const h = (item?.h || 0) + deltaY;
    const fontSize =
      item.type === ELEMENT_TYPES.text
        ? round((item.fontSize ?? 0) * (h / item.h), 1)
        : item.fontSize;

    let props = {
      w: Math.abs(w),
      h: Math.abs(h),
      fontSize,
    };

    addItemProperties(itemId, props);
  };

  const handleDragEndInner = (e: DragEndEvent) => {
    let { delta, active, activatorEvent } = e;
    if ((activatorEvent as unknown as MouseEvent<HTMLDivElement>).shiftKey) {
      const minValue = Math.min(delta.x, delta.y);
      delta = {
        x: minValue,
        y: minValue,
      };
    }
    const deltaX = isActiveItemRotated270
      ? delta.x * -1
      : isActiveItemRotated180
      ? delta.y * -1
      : delta.x;
    const deltaY = isActiveItemRotated270
      ? delta.y * -1
      : isActiveItemRotated180
      ? delta.x
      : delta.y;
    if (active?.id.toString().startsWith("resize_")) {
      itemResizeEvent(active.id.toString(), {
        x: deltaX / zoomRatio,
        y: deltaY / zoomRatio,
      });
    } else {
      const item = items[active.id];
      const x = item?.x + deltaX / zoomRatio;
      const y = item?.y + deltaY / zoomRatio;
      const transform = { x: deltaX, y: deltaY };
      const {
        left,
        leftDistance,
        rightDistance,
        rightDropElementXPosition,
        top,
        topDistance,
        bottomDistance,
        bottomDropElementYPosition,
      } = getClosestElement({
        items,
        focusElementId: active.id.toString(),
        zoomRatio,
        transform,
      });
      const newProperties = {
        x:
          ((!rightDistance || (leftDistance && rightDistance > leftDistance)) &&
          leftDistance &&
          leftDistance < 10 / zoomRatio
            ? left
            : rightDistance && rightDistance < 10 / zoomRatio
            ? rightDropElementXPosition
            : x) ?? 0,
        y:
          (topDistance && topDistance < 10 / zoomRatio
            ? top
            : bottomDistance && bottomDistance < 10 / zoomRatio
            ? bottomDropElementYPosition
            : y) ?? 0,
      };
      addItemProperties(active.id.toString(), newProperties);
    }
  };

  const removeElementFocus = () => {
    setActiveDraggable(null);
  };

  const bgStyle =
    background?.type === "color"
      ? {
          background: background.color ?? "white",
        }
      : {
          backgroundImage: `url(${background.image})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        };

  const preview = useMemo(() => mode === "preview", []);
  const allItems = useMemo(() => {
    return orderBy(Object.values(items), (item) => item.order);
  }, [items]);

  return (
    <div
      style={{
        width: "fit-content",
        maxWidth: '100%'
      }}
      id="editorDesigner"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "fit-content",
          flexGrow: 2,
        }}
      >
        {preview ? (
          <>preview</>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div>
                <DropableItem>
                  <DndContext
                    sensors={sensors}
                    onDragEnd={handleDragEndInner}
                    onDragStart={(e) => {
                      if (e?.active?.id.toString().startsWith("resize")) {
                        // do nothing
                      } else {
                        setActiveDraggable(e?.active?.id.toString());
                      }
                    }}
                    modifiers={[
                      ({ transform, ...rest }) => {
                        return {
                          ...transform,
                          x:
                            Math.ceil(
                              (rotate && !isActiveItemRotated180
                                ? isActiveItemRotated270
                                  ? transform.y
                                  : transform.y * -1
                                : transform.x) / 0.1
                            ) * 0.1,
                          y:
                            Math.ceil(
                              (rotate && !isActiveItemRotated180
                                ? isActiveItemRotated270
                                  ? transform.x * -1
                                  : transform.x
                                : transform.y) / 0.1
                            ) * 0.1,
                        };
                      },
                    ]}
                    onDragMove={({
                      active,
                      delta,
                      activatorEvent,
                      ...rest
                    }) => {
                      if (active?.id.toString().startsWith("resize_")) {
                        if (
                          (
                            activatorEvent as unknown as MouseEvent<HTMLDivElement>
                          ).shiftKey
                        ) {
                          const minValue = Math.min(delta.x, delta.y);
                          delta = {
                            x: minValue,
                            y: minValue,
                          };
                        }
                        setActiveDelta(delta);
                      }
                    }}
                  >
                    <GridLines />
                    <div>
                      <div
                        className="idCardContainer"
                        style={{
                          width: templatePageDetails.width,
                          padding: "0px",
                          height: templatePageDetails.height,
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            paddingTop: pageDetails?.pageMarginTop ?? undefined,
                            paddingBottom:
                              pageDetails?.pageMarginBottom ?? undefined,
                            paddingLeft:
                              pageDetails?.pageMarginLeft ?? undefined,
                            paddingRight:
                              pageDetails?.pageMarginRight ?? undefined,
                            boxShadow: "0 4px 32px -14px rgba(64,87,109,.3)",
                            ...bgStyle,
                          }}
                          onClick={(e) => {
                            if (
                              (e.target as HTMLElement)?.dataset?.itemkey ===
                              undefined
                            ) {
                              removeElementFocus();
                            }
                          }}
                        >
                          <MarginBox />
                          <div
                            style={{
                              height: "100%",
                              borderWidth: pageDetails?.pageBorderWidth
                                ? pageDetails.pageBorderWidth + "px"
                                : undefined,
                              borderColor:
                                pageDetails?.pageBorderColor ?? "black",
                            }}
                          >
                            {items
                              ? concat(allItems, externalItems ?? []).map(
                                  (i) => {
                                    return (
                                      <EditorElement
                                        notDraggable={i.notDraggable}
                                        onClick={setActiveDraggable}
                                        id={i.id}
                                        key={i.id}
                                      />
                                    );
                                  }
                                )
                              : null}
                          </div>
                        </div>
                      </div>
                    </div>
                  </DndContext>
                </DropableItem>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const DropableItem = ({ children }: { children: ReactNode }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: "dropable",
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        opacity: isOver ? 0.7 : 1,
        position: "relative",
      }}
      id="dropable"
    >
      {children}
    </div>
  );
};
