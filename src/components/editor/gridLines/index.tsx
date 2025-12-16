import { useDraggable } from "@dnd-kit/core";
import concat from "lodash/concat";
import debounce from "lodash/debounce";
import filter from "lodash/filter";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDndStore } from "../store/dndStore";
import { useFocusElement } from "./focusElementProvider";
import { getClosestElement, type GetClosestElement } from "./utils";

export const GridLines = () => {
  // const { workerRef } = useCommonProvider()
  const items = useDndStore((s) => s.items);
  const zoomRatio = useDndStore((s) => s.zoomRatio);
  const [closeElements, setCloseElements] = useState<GetClosestElement | null>(
    null
  );
  const { focusElementDetails, reset } = useFocusElement();
  const { focusElementId } = focusElementDetails;

  const { transform } = useDraggable({
    disabled: false,
    id: focusElementId ?? "",
  });

  const filteredItems = useMemo(() => {
    return concat(filter(items, (item) => item.id !== focusElementId));
  }, [focusElementId, items]);

  useEffect(() => {
    // workerRef?.current?.postMessage({
    //   action: WORKER_ACTIONS.getClosestElement,
    //   data:,
    // });
    if (focusElementId) {
      const response = getClosestElement({
        zoomRatio,
        filteredItems,
        focusElementId: focusElementId,
        items,
        transform,
      });
      setCloseElements(response);
    } else {
      setCloseElements(null);
    }
  }, [zoomRatio, filteredItems, focusElementId, items, transform]);

  const resetCloses = useCallback(
    debounce((data) => {
      setCloseElements(data);
    }, 40),
    []
  );

  // useEffect( () => {
  //     if(workerRef?.current)
  //     workerRef.current.onmessage = (evt) => {
  //         resetCloses(evt.data);
  //     };
  // },[resetCloses, workerRef])

  const borderWidth = 1;

  return (
    <div>
      {closeElements?.left ? (
        <div
          style={{
            position: "absolute",
            zIndex: 9,
            top: 0,
            left: closeElements.left - 1 + "px",
            width: borderWidth+"px",
            borderStyle: "solid",
            height: "100%",
            transform: 'scaleX(0.5)'
          }}
          className="bg-blue-400"
        />
      ) : null}
      {closeElements?.right ? (
        <div
          style={{
            position: "absolute",
            zIndex: 9,
            top: 0,
            left: closeElements.right - 1 + "px",
            width: borderWidth+"px",
            height: "100%",
            transform: 'scaleX(0.5)'
          }}
          className="bg-blue-400"
        />
      ) : null}
      {closeElements?.top ? (
        <div
          style={{
            position: "absolute",
            zIndex: 9,
            top: closeElements.top - 1,
            left: "0px",
            height: borderWidth+"px",
            borderStyle: "solid",
            width: "100%",
            transform: 'scaleY(0.5)'
          }}
          className="bg-blue-400"
        />
      ) : null}
      {closeElements?.bottom ? (
        <div
          style={{
            position: "absolute",
            zIndex: 9,
            top: closeElements.bottom - 1,
            left: "0px",
            height: borderWidth+"px",
            borderStyle: "solid",
            width: "100%",
            transform: 'scaleY(0.5)'
          }}
          className="bg-blue-400"
        />
      ) : null}
    </div>
  );
};
