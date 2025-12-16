import clsx from "clsx";
import debounce from "lodash/debounce";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { getTotalDigits } from "../gridLines/utils";
import { convertMMToPx, convertPxToMM } from "../helper/size";
import { createKey, useDndStore } from "../store/dndStore";

export const ScaleLines = () => {
  const container = document.getElementById("editorDesignerContainer");
  const designEditor = document.getElementById("editorDesigner");
  const containerBoundingClients = container?.getBoundingClientRect();
  const designEditorBoundingClients = designEditor?.getBoundingClientRect();
  const fromLeft =
    designEditorBoundingClients && containerBoundingClients
      ? designEditorBoundingClients?.x - containerBoundingClients?.x
      : 0;
  const fromTop =
    designEditorBoundingClients && containerBoundingClients
      ? designEditorBoundingClients.y - containerBoundingClients.y
      : 0;

  const zoomRatio = useDndStore((s) => s.zoomRatio);
  const [addNewElements, setAddNewElements] = useState<
    {
      id: string;
      direction: string;
      mm: number;
      zoomRatio: number;
    }[]
  >([]);

  const [scales, setScales] = useState<{
    top: { leftPos: number; scale: number }[];
    left: { topPos: number; scale: number }[];
    fromLeft: number;
    fromTop: number;
  }>({
    top: [],
    left: [],
    fromLeft: 0,
    fromTop: 0,
  });

  const calculateScales = useCallback(
    debounce(() => {
      if (!containerBoundingClients || !designEditorBoundingClients) return;

      const totalWidth = container?.scrollWidth ?? 0;
      const totalHeight = container?.scrollHeight ?? 0;
      let startPosition = 0; // fromLeft * -1;
      let topScales: number[] = [];
      let leftScales: number[] = [];
      const gap = parseFloat(convertMMToPx(1)) * zoomRatio;

      while (startPosition < totalWidth) {
        topScales.push(parseFloat(convertPxToMM(startPosition / zoomRatio)));
        startPosition += gap;
      }

      let leftStartPosition = 0;

      while (leftStartPosition < totalHeight) {
        leftScales.push(
          parseFloat(convertPxToMM(leftStartPosition / zoomRatio))
        );
        leftStartPosition += gap;
      }

      topScales = topScales.filter(
        (scale, index) => index % parseInt((10 / zoomRatio).toString()) === 0
      );
      leftScales = leftScales.filter(
        (scale, index) => index % parseInt((10 / zoomRatio).toString()) === 0
      );

      setScales({
        top: topScales.map((s) => ({
          leftPos: s * zoomRatio,
          scale: s,
        })),
        left: leftScales.map((s) => ({
          topPos: s * zoomRatio,
          scale: s,
        })),
        fromTop,
        fromLeft,
      });
    }, 10),
    [zoomRatio, container, fromLeft, fromTop]
  );

  useEffect(() => {
    calculateScales();
  }, [calculateScales]);

  useEffect(() => {
    const handleScroll = () => {
      calculateScales();
    };
    container?.addEventListener("resize", handleScroll);
    container?.addEventListener("scroll", handleScroll);
    return () => {
      container?.removeEventListener("resize", handleScroll);
      container?.removeEventListener("scroll", handleScroll);
    };
  }, [calculateScales]);

  const handleAddVerticalLine = (
    e: MouseEvent<HTMLDivElement>,
    isDragEnd?: boolean
  ) => {
    if (designEditor && e.clientX > 0) {
      const direction = e.currentTarget.dataset["direction"] ?? "horizontal";

      const newData = {
        direction: direction,
        mm: parseFloat(
          convertPxToMM(
            ((direction === "vertical" ? e.clientX : e.clientY) -
              (direction === "vertical"
                ? designEditor?.getBoundingClientRect().x
                : designEditor?.getBoundingClientRect().y)) /
              zoomRatio
          )
        ),
        zoomRatio,
      };
      const rulerId = e.currentTarget.id;
      if (newData.mm < -1 && isDragEnd) {
        setAddNewElements((prev) => {
          const newRulers = prev.filter((r) => r.id !== rulerId);
          return newRulers;
        });
      } else {
        setAddNewElements((prev) => {
          let newElements = rulerId
            ? prev.map((r) => (r.id === rulerId ? { ...r, ...newData } : r))
            : [
                ...prev,
                {
                  ...newData,
                  id: createKey(),
                },
              ];
          return newElements;
        });
      }
    }
  };

  return (
    <>
      {addNewElements.map((ruler, index) => {
        const position =
          parseFloat(convertMMToPx(ruler.mm)) * zoomRatio +
          (ruler.direction === "vertical" ? fromLeft : fromTop) +
          "px";
        return (
          <div
            className={clsx("absolute top-0 z-15 cursor-grab", {
              "w-[1px] hover:scale-300 h-full": ruler.direction === "vertical",
              "h-[1px] hover:scale-300 w-full":
                ruler.direction === "horizontal",
            })}
            style={{
              left: ruler.direction === "vertical" ? position : 0,
              top: ruler.direction === "horizontal" ? position : 0,
              background: "red",
            }}
            data-direction={ruler.direction}
            id={ruler.id}
            draggable
            onDragEnd={(e) => handleAddVerticalLine(e, true)}
            onDrag={handleAddVerticalLine}
          ></div>
        );
      })}
      <div
        onClick={handleAddVerticalLine}
        data-direction="vertical"
        className="select-none absolute top-0 w-full z-15"
        style={{
          left: scales.fromLeft,
        }}
      >
        <div className={clsx("flex h-4 relative")}>
          {scales.top.map(({ scale, leftPos }) => {
            return (
              <div
                className="text-[8px]"
                style={{
                  position: "absolute",
                  left: leftPos + "mm",
                  height: "100%",
                  width: scales.top[1].leftPos - scales.top[0].leftPos + "mm",
                }}
                key={scale}
              >
                <div
                  style={{
                    width: "fit-content",
                    transform: "translateX(-50%)",
                  }}
                >
                  {parseInt(scale.toString())}
                </div>
                <div
                  style={
                    {
                      // transform: 'translateX(-6px)',
                    }
                  }
                  className="flex justify-between w-full"
                >
                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "10px",
                    }}
                  />
                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "6px",
                    }}
                  />

                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderLeft: "1px solid black",
                      height: "4px",
                    }}
                  />
                  <div
                    style={{
                      height: "4px",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        onClick={handleAddVerticalLine}
        data-direction="horizontal"
        className="select-none absolute top-0 w-full z-15"
        style={{
          top: scales.fromTop,
        }}
      >
        <div
          className={clsx(
            `flex w-${
              getTotalDigits(
                Math.max(...scales.left.map((i) => i.scale), 100)
              ) * 2
            } relative`
          )}
        >
          {scales.left.map(({ scale, topPos }) => {
            return (
              <div
                className="text-[8px]"
                style={{
                  position: "absolute",
                  top: topPos + "mm",
                  left: "5px",
                  width: "100%",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  height: scales.left[1].topPos - scales.left[0].topPos + "mm",
                }}
                key={scale}
              >
                <div
                  style={{
                    width: "100%",
                    transform: "translateY(-50%)",
                    paddingRight: "1px",
                  }}
                >
                  {parseInt(scale.toString())}
                </div>
                <div
                  style={
                    {
                      // transform: 'translateY(-50%)',
                    }
                  }
                  className="flex flex-col justify-between h-full"
                >
                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "10px",
                    }}
                  />
                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "6px",
                    }}
                  />

                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "4px",
                    }}
                  />

                  <div
                    style={{
                      borderTop: "1px solid black",
                      width: "4px",
                    }}
                  />
                  <div
                    style={{
                      width: "4px",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
