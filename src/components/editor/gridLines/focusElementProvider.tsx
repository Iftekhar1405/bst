import debounce from "lodash/debounce";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { convertPxToMM } from "../helper/size";
import { useDndStore } from "../store/dndStore";

type FocusElementDetails = {
  x: number;
  y: number;
  focusElementId?: string | null;
  width: number;
  height: number;
};

type FocusElementContext = {
  focusElementDetails: FocusElementDetails;
  reset: () => void;
  setFocusElementDetails: (details: FocusElementDetails) => void;
};

export const FocusElementContext = createContext<FocusElementContext | null>(
  null
);
export const useFocusElement = () => {
  const value = useContext(FocusElementContext);
  if (!value)
    throw new Error(
      "useFocusElement must be used within a FocusElementProvider"
    );
  return value;
};

type FocusElementProviderProps = {
  zoomRatio: number;
  children: ReactNode;
};

export const FocusElementProvider = ({
  zoomRatio,
  children,
}: FocusElementProviderProps) => {
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const [focusElementDetails, setFocusElementDetails] =
    useState<FocusElementDetails>({
      x: 0,
      y: 0,
      focusElementId: null,
      width: 0,
      height: 0,
    });
  const zoomContainerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    debounce((e: MouseEvent<HTMLDivElement>) => {
      const { pageX, pageY } = e;
      let focusElement = document
        .elementsFromPoint(pageX, pageY)
        ?.filter((el) => {
          const element = el as HTMLElement;
          return (
            !(element?.dataset.notfocus === "true") ||
            (element?.ariaRoleDescription !== "draggable" &&
              element.parentElement?.ariaRoleDescription !== "draggable")
          );
        })
        .sort((el) => {
          return (
            Math.abs(el.getBoundingClientRect().top - pageY) +
            Math.abs(el.getBoundingClientRect().left - pageX)
          );
        })
        .at(0) as HTMLElement | undefined;
      // to prevent other element from getting focus only element in editor should be focused | parent comparison for image
      if (
        !focusElement ||
        focusElement?.dataset?.notfocus === "true" ||
        (focusElement?.ariaRoleDescription !== "draggable" &&
          focusElement.parentElement?.ariaRoleDescription !== "draggable")
      ) {
        setFocusElementDetails((prev) => ({
          ...prev,
          x: 0,
          y: 0,
          focusElementId: focusElement ? focusElement.dataset?.itemkey : null,
          width: 0,
          height: 0,
        }));
        return;
      }

      let focusElementData = focusElement.getClientRects()[0];
      let containerData = zoomContainerRef.current?.getClientRects()[0];
      const xPosition = containerData
        ? focusElementData.x - containerData.left
        : 0;
      const yPosition = containerData
        ? focusElementData.y - containerData.top
        : 0;
      setFocusElementDetails((prev) => ({
        ...prev,
        x: xPosition,
        y: yPosition,
        focusElementId: focusElement ? focusElement.dataset?.itemkey : null,
        width: focusElementData.width,
        height: focusElementData.height,
      }));
    }, 40),
    []
  );

  const reset = useCallback(() => {
    setFocusElementDetails({
      x: 0,
      y: 0,
      focusElementId: null,
      width: 0,
      height: 0,
    });
  }, []);

  const values = useMemo(
    () => ({
      focusElementDetails,
      reset,
      setFocusElementDetails,
    }),
    [focusElementDetails, reset, setFocusElementDetails]
  );

  return (
    <FocusElementContext.Provider value={values}>
      <div
        style={{
          height: "100%",
          position: "relative",
        }}
        ref={zoomContainerRef}
        onMouseMove={handleMouseMove}
      >
        {focusElementDetails.focusElementId && !activeDraggable ? (
          <div>
            {/* top border */}
            <div
              style={{
                position: "absolute",
                top: focusElementDetails.y,
                left: focusElementDetails.x,
                transform: "translateY(-100%)",
                fontSize: 10,
                wordBreak: "keep-all",
                whiteSpace: "nowrap",
                fontWeight: "bold",
                padding: "2px",
                width: Math.max(100, focusElementDetails.width),
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: "2px",
              }}
            >
              <div>{convertPxToMM(focusElementDetails.width / zoomRatio)}</div>
              <div
                style={{
                  padding: "1px 0px",
                }}
              >
                x
              </div>
              <div>
                {convertPxToMM(focusElementDetails.height / zoomRatio)} mm
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                zIndex: 1,
                top: focusElementDetails.y,
                left: focusElementDetails.x,
                width: focusElementDetails.width,
                border: "2px solid",
              }}
              className="border-green-400"
            />
            <div
              style={{
                position: "absolute",
                zIndex: 1,
                top: focusElementDetails.y,
                left: focusElementDetails.x,
                height: focusElementDetails.height,
                borderLeft: "2px solid",
              }}
              className="border-green-400"
            />
            {/* Left border */}
            <div
              style={{
                position: "absolute",
                zIndex: 1,
                top: focusElementDetails.y,
                left: focusElementDetails.x + focusElementDetails.width,
                height: focusElementDetails.height,
                width: "0px",
                borderRight: "2px solid",
              }}
              className="border-green-400"
            />
            {/* right border */}
            <div
              style={{
                position: "absolute",
                zIndex: 1,
                top: focusElementDetails.y + focusElementDetails.height,
                left: focusElementDetails.x,
                width: focusElementDetails.width,
                borderBottom: "2px solid",
              }}
              className="border-green-400"
            />
            {/* bottom border */}
          </div>
        ) : null}
        <div
          style={{
            height: "100%",
            position: "relative",
          }}
        >
          {children}
        </div>
      </div>
    </FocusElementContext.Provider>
  );
};
