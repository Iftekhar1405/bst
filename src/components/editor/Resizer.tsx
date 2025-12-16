import { useDraggable } from "@dnd-kit/core";
import type { EditorItem } from "./schema";

export const Resizer = ({ id, rotateDeg }: { id: EditorItem["id"]; rotateDeg: number | null }) => {
  const {
    activatorEvent,
    active: activeNode,
    attributes,
    listeners,
    setNodeRef,
  } = useDraggable({
    id: "resize_" + id,
  });
  const iskeyboardActive =
    activatorEvent &&
    activeNode?.id === "resize_" + id &&
    activatorEvent.type === "keydown";

  return (
    <div style={{

        transform: `rotate(${rotateDeg ?? 0}deg)`,
        transformOrigin: 'center',
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0
    }}>
    <div
      ref={setNodeRef}
      style={{
        position: "absolute",
        bottom: -4,
        right: -4,
        height: 10,
        width: 10,
        backgroundColor: iskeyboardActive ? "cyan.400" : "white",
        borderRadius: "100%",
        borderColor: iskeyboardActive ? "cyan.400" : "gray.600",
        borderWidth: 1,
        cursor: "nwse-resize",
        zIndex: 10,
      }}
      {...listeners}
      {...attributes}
      data-notFocus={true}
    ></div>
    <div 
      className="bg-blue-400"
      style={{
        top: 0,
        left: 0,
        width: '1px',
        height: '100%',
        position: 'absolute',
      }} />
      <div 
      className="bg-blue-400"
      style={{
        top: 0,
        left: 0,
        width: '100%',
        height: '1px',
        position: 'absolute',
      }} />
      <div 
      className="bg-blue-400"
      style={{
        top: 0,
        right: 0,
        width: '1px',
        height: '100%',
        position: 'absolute',
      }} />
      <div 
      className="bg-blue-400"
      style={{
        bottom: 0,
        left: 0,
        height: '1px',
        width: '100%',
        position: 'absolute',
      }} />
    </div>
  );
};
