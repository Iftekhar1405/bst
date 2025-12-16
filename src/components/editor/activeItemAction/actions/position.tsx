import {
  useEffect,
  useState,
  type ChangeEventHandler,
  type MouseEventHandler,
} from "react";
import {
  PiAlignBottomThin,
  PiAlignCenterHorizontalThin,
  PiAlignCenterVerticalThin,
  PiAlignLeftThin,
  PiAlignRightThin,
  PiAlignTopThin,
} from "react-icons/pi";
import { RxLockClosed, RxLockOpen1 } from "react-icons/rx";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Clickable } from "../../common/clickable";
import { convertMMToPx, convertPxToMM } from "../../helper/size";
import { useDndStore } from "../../store/dndStore";

export const PositionAction = () => {
  const [itemDetails, setItemDetails] = useState({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
  })
  const [lockRatio, setLockRatio] = useState(false);
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const activeItem = useDndStore((s) =>
    activeDraggable ? s.items[activeDraggable] : null
  );
  const sendItemToFront = useDndStore((s) => s.sendItemToFront);
  const sendItemToBack = useDndStore((s) => s.sendItemToBack);
  const sendItemToBackward = useDndStore((s) => s.sendItemToBackward);
  const sendItemToForward = useDndStore((s) => s.sendItemToForward);
  const pageDetails = useDndStore((s) => s.pageDetails);
  const addActiveItemPropAction = useDndStore((s) => s.addActiveItemPropAction);


  useEffect(() => {
    if(activeItem){
    let newDetails = {...itemDetails};
    if(parseFloat(convertPxToMM(activeItem.y)) !== newDetails.top){
      newDetails.top = parseFloat(convertPxToMM(activeItem.y));
    }  
    if(parseFloat(convertPxToMM(activeItem.x)) !== newDetails.left){
      newDetails.left = parseFloat(convertPxToMM(activeItem.x));
    }
    if(parseFloat(convertPxToMM(activeItem.w)) !== newDetails.width){
      newDetails.width = parseFloat(convertPxToMM(activeItem.w));
    }
    if(parseFloat(convertPxToMM(activeItem.h)) !== newDetails.height){
      newDetails.height = parseFloat(convertPxToMM(activeItem.h));
    }
    setItemDetails(newDetails);
  }
  },[activeItem])

  const toggleLockRatio: MouseEventHandler<HTMLButtonElement> = () => {
    setLockRatio(!lockRatio);
  };

  const handleChangeWidth: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (activeItem) {
      const newWidth = parseFloat(
        convertMMToPx(parseFloat(e.currentTarget.value || "0"))
      );
      if (!lockRatio) {
        addActiveItemPropAction({
          w: newWidth,
        });
      } else {
        const widthRatio = newWidth === 0 ? 0 : newWidth / activeItem.w;
        const newHeight = (activeItem.h || newWidth) * widthRatio; 
        addActiveItemPropAction({
          w: newWidth,
          h: newHeight,
        });
      }
    }
  };
      
  const handleChangeHeight: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (activeItem) {
      const newHeight = parseFloat(
        convertMMToPx(parseFloat(e.currentTarget.value || "0"))
      );
      if (!lockRatio){ 
        addActiveItemPropAction({
          h: newHeight,
        });
      } else {
        const heightRatio = newHeight === 0 ? 0 : newHeight / activeItem.h;
        const newWidth = (activeItem.w || heightRatio) * heightRatio;
        addActiveItemPropAction({
          w: newWidth,
          h: newHeight,
        });
      }
    }
  }

  if (!activeDraggable || !activeItem) return null;
  return (
    <div className="border-l px-2">
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable>Position</Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent align="start" className="mt-4 min-w-[400px]">
          <div>
            <div className="flex gap-2">
              <div className="grow flex flex-col gap-2">
                <Clickable
                  onClick={() => sendItemToForward(activeDraggable)}
                  className="flex grow border px-4 py-2 items-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M12.75 5.82v8.43a.75.75 0 1 1-1.5 0V5.81L8.99 8.07A.75.75 0 1 1 7.93 7l2.83-2.83a1.75 1.75 0 0 1 2.47 0L16.06 7A.75.75 0 0 1 15 8.07l-2.25-2.25zM15 10.48l6.18 3.04a1 1 0 0 1 0 1.79l-7.86 3.86a3 3 0 0 1-2.64 0l-7.86-3.86a1 1 0 0 1 0-1.8L9 10.49v1.67L4.4 14.4l6.94 3.42c.42.2.9.2 1.32 0l6.94-3.42-4.6-2.26v-1.67z"
                    ></path>
                  </svg>
                  <div>Forward</div>
                </Clickable>
                <Clickable
                  onClick={() => sendItemToFront(activeDraggable)}
                  className="flex grow border px-4 py-2 items-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M12.75 3.82v9.43a.75.75 0 1 1-1.5 0V3.81L8.99 6.07A.75.75 0 1 1 7.93 5l2.83-2.83a1.75 1.75 0 0 1 2.47 0L16.06 5A.75.75 0 0 1 15 6.07l-2.25-2.25zM15 8.48l6.18 3.04a1 1 0 0 1 0 1.79l-7.86 3.86a3 3 0 0 1-2.64 0l-7.86-3.86a1 1 0 0 1 0-1.8L9 8.49v1.67L4.4 12.4l6.94 3.42c.42.2.9.2 1.32 0l6.94-3.42-4.6-2.26V8.48zm4.48 7.34 1.7.83a1 1 0 0 1 0 1.8l-7.86 3.86a3 3 0 0 1-2.64 0l-7.86-3.86a1 1 0 0 1 0-1.8l1.7-.83 1.7.83-1.82.9 6.94 3.41c.42.2.9.2 1.32 0l6.94-3.41-1.82-.9 1.7-.83z"
                    ></path>
                  </svg>{" "}
                  <div>To front</div>
                </Clickable>
              </div>
              <div className="grow flex flex-col  gap-2">
                <Clickable
                  onClick={() => sendItemToBackward(activeDraggable)}
                  className="flex grow border px-4 py-2 items-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M12.75 18.12V9.75a.75.75 0 1 0-1.5 0v8.37l-2.26-2.25a.75.75 0 0 0-1.06 1.06l2.83 2.82c.68.69 1.79.69 2.47 0l2.83-2.82A.75.75 0 0 0 15 15.87l-2.25 2.25zM15 11.85v1.67l6.18-3.04a1 1 0 0 0 0-1.79l-7.86-3.86a3 3 0 0 0-2.64 0L2.82 8.69a1 1 0 0 0 0 1.8L9 13.51v-1.67L4.4 9.6l6.94-3.42c.42-.2.9-.2 1.32 0L19.6 9.6 15 11.85z"
                    ></path>
                  </svg>
                  <div>Backward</div>
                </Clickable>
                <Clickable
                  onClick={() => sendItemToBack(activeDraggable)}
                  className="flex grow border px-4 py-2 items-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="m19.48 10.82 1.7.83a1 1 0 0 1 0 1.8L15 16.49V14.8l4.6-2.26-1.82-.9 1.7-.83zm-14.96 0-1.7.83a1 1 0 0 0 0 1.8L9 16.49V14.8l-4.6-2.26 1.82-.9-1.7-.83zm8.23 9.5L15 18.07a.75.75 0 0 1 1.06 1.06l-2.83 2.83c-.68.68-1.79.68-2.47 0l-2.83-2.83a.75.75 0 0 1 1.06-1.06l2.26 2.26V6.9a.75.75 0 1 1 1.5 0v13.43zM15 11.35V9.68l4.6-2.27L12.66 4c-.42-.2-.9-.2-1.32 0L4.4 7.4 9 9.68v1.67L2.82 8.3a1 1 0 0 1 0-1.8l7.86-3.86a3 3 0 0 1 2.64 0l7.86 3.87a1 1 0 0 1 0 1.79L15 11.35z"
                    ></path>
                  </svg>{" "}
                  <div>To back</div>
                </Clickable>
              </div>
            </div>
            <div>
              <div className="mt-4 font-bold">Align to page</div>
              <div className="mt-2">
                <div className="flex gap-2">
                  <div className="flex grow flex-col gap-2">
                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          y: 0,
                        });
                      }}
                      className="flex grow gap-2 border px-4 py-2 items-center"
                    >
                      <PiAlignTopThin size={20} />
                      <div>Top</div>
                    </Clickable>
                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          y: (pageDetails.height - (activeItem?.h ?? 0)) / 2,
                        });
                      }}
                      className="flex gap-2 grow border px-4 py-2 items-center"
                    >
                      <PiAlignCenterVerticalThin size={20} />
                      <div>Middle</div>
                    </Clickable>
                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          y: pageDetails.height - (activeItem?.h ?? 0),
                        });
                      }}
                      className="flex gap-2 grow border px-4 py-2 items-center"
                    >
                      <PiAlignBottomThin size={20} />
                      <div>Bottom</div>
                    </Clickable>
                  </div>
                  <div className="flex grow flex-col gap-2">
                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          x: 0,
                        });
                      }}
                      className="flex gap-2 grow border px-4 py-2 items-center"
                    >
                      <PiAlignLeftThin size={20} />
                      <div>Left</div>
                    </Clickable>

                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          x: (pageDetails.width - (activeItem?.w ?? 0)) / 2,
                        });
                      }}
                      className="flex gap-2 grow border px-4 py-2 items-center"
                    >
                      <PiAlignCenterHorizontalThin size={20} />
                      <div>Center</div>
                    </Clickable>
                    <Clickable
                      onClick={() => {
                        addActiveItemPropAction({
                          x: pageDetails.width - (activeItem?.w ?? 0),
                        });
                      }}
                      className="flex gap-2 grow border px-4 py-2 items-center"
                    >
                      <PiAlignRightThin size={20} />
                      <div>Right</div>
                    </Clickable>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="mt-4 font-bold">Position</div>
              <div className="mt-2">
                <div className="flex gap-1">
                  <div className="grow pr-1 py-2">
                    <div className="mb-2">Top (mm)</div>
                    <Input
                      type="number"
                      step={0.1}
                      value={itemDetails.top || ""}
                      onChange={(e) =>
                        addActiveItemPropAction({
                          y: parseFloat(convertMMToPx(e.target.value || "0")),
                        })
                      }
                    />
                  </div>
                  <div className="grow py-2">
                    <div className="mb-2">Left (mm)</div>
                    <Input
                      type="number"
                      step={0.1}
                      value={itemDetails.left || ""}
                      onChange={(e) =>
                        addActiveItemPropAction({
                          x: parseFloat(convertMMToPx(e.target.value || "0")),
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="mt-4 font-bold">Size</div>
                <div className="mt-2">
                  <div className="flex gap-1 items-end">
                    <div className="grow pr-1 py-2">
                      <div className="mb-2">Width (mm)</div>
                      <Input
                        type="number"
                        step={0.1}
                        value={itemDetails.width || ""}
                        onChange={handleChangeWidth}
                      />
                    </div>
                    <div className="grow py-2">
                      <div className="mb-2">Height (mm)</div>
                      <Input
                        type="number"
                        step={0.1}
                        value={itemDetails.height || ""}
                        onChange={handleChangeHeight}
                      />
                    </div>
                    <div className="grow px-2 py-2">
                      <div className="mb-2">Ratio</div>
                      <Button onClick={toggleLockRatio} variant="outline">
                        {lockRatio ? (
                          <RxLockClosed size={20} />
                        ) : (
                          <RxLockOpen1 size={20} />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
