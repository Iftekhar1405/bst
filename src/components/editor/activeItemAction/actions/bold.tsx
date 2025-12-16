import { BiBold } from "react-icons/bi";
import { VscBold } from "react-icons/vsc";
import { Clickable, type ClickableProps } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type BoldActionProps = {
  bold?: TemplateStyle["bold"];
  onChange: (value: TemplateStyle["bold"]) => void;
};

export const BoldAction = ({ bold, onChange }: BoldActionProps) => {
  const handleToggle: ClickableProps["onClick"] = () => {
    onChange(bold ? 0 : 1);
  };

  return (
    <div>
      <Clickable active={bold ? true : false} onClick={handleToggle}>
        {bold ? <BiBold size={20} /> : <VscBold size={20} />}
      </Clickable>
    </div>
  );
};
