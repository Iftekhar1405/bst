import { RxLetterCaseLowercase } from "react-icons/rx";
import { Clickable, type ClickableProps } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type LowercaseActionProps = {
  textTransform?: TemplateStyle["textTransform"];
  onChange: (value: TemplateStyle["textTransform"]) => void;
};

export const LowercaseAction = ({
  textTransform,
  onChange,
}: LowercaseActionProps) => {
  const isActive = textTransform === "lowercase";

  const handleToggleTransform: ClickableProps["onClick"] = () => {
    onChange(isActive ? null : "lowercase");
  };

  return (
    <div>
      <Clickable active={isActive} onClick={handleToggleTransform}>
        <RxLetterCaseLowercase size={20} />
      </Clickable>
    </div>
  );
};
