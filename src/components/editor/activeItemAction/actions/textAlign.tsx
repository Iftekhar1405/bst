import { FiAlignCenter, FiAlignLeft, FiAlignRight } from "react-icons/fi";
import { Clickable } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type TextAlignActionProps = {
  hAlign: TemplateStyle["hAlign"];
  onChange: (value: TemplateStyle["hAlign"]) => void;
};

export const TextAlignAction = ({ hAlign, onChange }: TextAlignActionProps) => {
  const handleToggleAlignment = () => {
    const newAlign =
      hAlign === "left" ? "center" : hAlign === "right" ? "left" : "right";
    onChange(newAlign);
  };

  return (
    <div>
      <Clickable active={hAlign ? true : false} onClick={handleToggleAlignment}>
        {hAlign === "right" ? (
          <FiAlignRight size={20} />
        ) : hAlign === "center" ? (
          <FiAlignCenter size={20} />
        ) : (
          <FiAlignLeft size={20} />
        )}
      </Clickable>
    </div>
  );
};
