import { RxLetterCaseCapitalize } from "react-icons/rx";
import { Clickable, type ClickableProps } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type CapitalizeActionProps = {
  textTransform?: TemplateStyle["textTransform"];
  onChange: (value: TemplateStyle["textTransform"]) => void;
};

export const CapitalizeAction = ({
  textTransform,
  onChange,
}: CapitalizeActionProps) => {
  const isActive = textTransform === "capitalize";

  const handleToggleTransform: ClickableProps["onClick"] = () => {
    onChange(isActive ? null : "capitalize");
  };

  return (
    <div>
      <Clickable active={isActive} onClick={handleToggleTransform}>
        <RxLetterCaseCapitalize size={20} />
      </Clickable>
    </div>
  );
};
