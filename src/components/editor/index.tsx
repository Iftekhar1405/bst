import "./editor.css";
import { EditorDesigner, type EditorDesignerProps } from "./editorDesigner";
import { EditorProvider } from "./providers/editorProvider";
import { Sidebar } from "./sidebar";

export const Editor = (props: EditorDesignerProps) => {
  return (
    <EditorProvider defaultData={props.provider}>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "row",
        }}
        className="bg-gray-100 designStudioEditor overflow-hidden"
      >
        <Sidebar />
        <div className="grow-1 overflow-hidden h-full">
          <EditorDesigner {...props} />
        </div>
      </div>
    </EditorProvider>
  );
};
