import type { ReactNode } from "react";
import { BsBoxes, BsImage, BsQrCode } from "react-icons/bs";
import { CiText } from "react-icons/ci";
import { ELEMENT_TYPES } from "../../schema";

export const EditorElementLabels: Partial<
  Record<
    ELEMENT_TYPES,
    {
      label: string;
      icon: ReactNode;
    }
  >
> = {
  [ELEMENT_TYPES.text]: {
    label: "Text",
    icon: <CiText />,
  },
  [ELEMENT_TYPES.image]: {
    label: "Image",
    icon: <BsImage />,
  },
  [ELEMENT_TYPES.box]: {
    label: "Box",
    icon: <BsBoxes />,
  },
  [ELEMENT_TYPES.qrCode]: {
    label: "Box",
    icon: <BsQrCode />,
  },
};

export const CreateKeyFromLabel = (key: string) => {
  return key.replace(/[&\/\\#,+()$~%.'":* ?<>{}]/g,'_');
}