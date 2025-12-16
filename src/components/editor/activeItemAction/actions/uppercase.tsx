import { RxLetterCaseUppercase } from "react-icons/rx";
import { Clickable, type ClickableProps } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type UppercaseActionProps = {
  textTransform?: TemplateStyle["textTransform"];
  onChange: (value: TemplateStyle["textTransform"]) => void;
};

export const UppercaseAction = ({
  textTransform,
  onChange,
}: UppercaseActionProps) => {
  const isActive = textTransform === "uppercase";

  const handleToggleTransform: ClickableProps["onClick"] = () => {
    onChange(isActive ? null : "uppercase");
  };

  return (
    <div className="border-l px-2">
      <Clickable active={isActive} onClick={handleToggleTransform}>
        <RxLetterCaseUppercase size={20} />
      </Clickable>
    </div>
  );
};
