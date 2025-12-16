import { HiUnderline } from "react-icons/hi2";
import { Clickable, type ClickableProps } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type UnderlineActionProps = {
  underline?: TemplateStyle["underline"];
  onChange: (value: TemplateStyle["underline"]) => void;
};

export const UnderlineAction = ({
  underline,
  onChange,
}: UnderlineActionProps) => {
  const handleToggle: ClickableProps["onClick"] = () => {
    onChange(underline ? false : true);
  };

  return (
    <div>
      <Clickable active={underline} onClick={handleToggle}>
        <HiUnderline size={20} />
      </Clickable>
    </div>
  );
};
