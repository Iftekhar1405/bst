import {
  createContext,
  useContext,
  useMemo,
  type PropsWithChildren,
} from "react";
import type { CertificateThemeFileType } from "~/schema";

export type EditorContext = {
  onSaveTemplate: (data: {
    fileName: string;
    file: File;
    type: CertificateThemeFileType;
  }) => void;
  onUploadFont: (data: {
    name: string;
    file: File
  }) => void;
};

const EditorContext = createContext<EditorContext | null>(null);

type EditorProviderProps = {
  defaultData: EditorContext;
} & PropsWithChildren;

export const EditorProvider = ({
  defaultData,
  children,
}: EditorProviderProps) => {
  const value = useMemo(() => defaultData, [defaultData]);

  return (
    <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
  );
};

export const useEditorContext = (): EditorContext => {
  const value = useContext(EditorContext);
  if (value === null)
    throw new Error("useEditorContext must be used within <EditorProvider>");
  return value;
};
