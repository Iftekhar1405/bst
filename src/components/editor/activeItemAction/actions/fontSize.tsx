import { MinusIcon, PlusIcon } from "lucide-react";
import { Input } from "~/components/ui/input";
import { Clickable } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type FontSizeActionProps = {
  fontSize: TemplateStyle["fontSize"];
  onChange: (props: { fontSize: TemplateStyle["fontSize"] }) => void;
};

export const FontSizeAction = ({ fontSize, onChange }: FontSizeActionProps) => {
  const handleChangeValue = (value: TemplateStyle["fontSize"]) => {
    onChange({
      fontSize: Number.isNaN(value) ? null : Math.max(value ?? 0, 1),
    });
  };

  return (
    <div className="border rounded-sm flex items-center">
      <Clickable onClick={() => handleChangeValue((fontSize ?? 0) - 1)}>
        <MinusIcon size={20} />
      </Clickable>
      <Input
        className="w-16 border-none
        [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
        "
        type="number"
        min={0}
        value={fontSize ?? ""}
        onChange={(e) => {
          const newFontSize = parseInt(e.currentTarget.value ?? 0);
          handleChangeValue(newFontSize);
        }}
      />
      <Clickable onClick={() => handleChangeValue((fontSize ?? 0) + 1)}>
        <PlusIcon size={20} />
      </Clickable>
    </div>
  );
};
