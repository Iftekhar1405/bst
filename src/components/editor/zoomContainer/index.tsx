import { useEffect, useRef, type PropsWithChildren } from "react";
import { FocusElementProvider } from "../gridLines/focusElementProvider";
import { useDndStore } from "../store/dndStore";

type ZoomContainerProps = {
  children: React.ReactNode;
} & PropsWithChildren;

export const ZoomContainer = ({ children }: ZoomContainerProps) => {
  const zoomSpeed = 0.001;
  const minZoom = 0.1;
  const maxZoom = 6;

  const scale = useDndStore((s) => s.zoomRatio);
  const setScale = useDndStore((s) => s.setZoomRatio);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const container = containerRef.current;
  if (!container) return;

  const handleWheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left + container.scrollLeft;
    const mouseY = e.clientY - rect.top + container.scrollTop;

    const newScale = Math.min(Math.max(scale - e.deltaY * zoomSpeed, minZoom), maxZoom);
    const zoomRatio = newScale / scale;

    const newScrollLeft = mouseX * zoomRatio - (e.clientX - rect.left);
    const newScrollTop = mouseY * zoomRatio - (e.clientY - rect.top);

    setScale(newScale);
      container.scrollTo({
        left: newScrollLeft,
        // top: newScrollTop,
        behavior: "smooth", // smooth zooming could be enabled with 'smooth'
      });
  };

  window.addEventListener('wheel', handleWheel, { passive: false });

  return () => {
    window.removeEventListener('wheel', handleWheel);
  };
}, [scale, zoomSpeed, maxZoom, minZoom, setScale]);

  useEffect(() => {
    const content = contentRef.current;
    if (content) {
            if(content)
        content.style.padding = `${ 4 * ( 1 + scale) }% ${ scale }%`; 
      content.style.transform = `scale(${scale})`;
      content.style.transformOrigin = "top left";
      content.style.width = `${100 / scale}%`;
      content.style.height = `${100 / scale}%`; 
    }
  }, [scale]);

  return (
    <>
      <FocusElementProvider zoomRatio={scale}>
        <div
          ref={containerRef}
          style={{
            overflow: "auto",
            width: "100%",
            height: "100%",
            position: "relative",
            paddingLeft: `${20 * scale}px`, // or whatever left space you want
            paddingTop: `${20 * scale}px`, // or whatever left space you want
          }}
          id='editorDesignerContainer'
        >
          <div
            ref={contentRef}
            style={{
              display: "inline-block",
              width: "100%",
              height: "100%",
            }}
          >
            {children}
          </div>
        </div>
      </FocusElementProvider>
    </>
  );
};
