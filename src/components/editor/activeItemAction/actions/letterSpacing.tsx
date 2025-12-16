import { MdOutlineFormatLineSpacing } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Slider } from "~/components/ui/slider";
import { Clickable } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type LetterSpacingActionProps = {
  lineHeight: TemplateStyle["lineHeight"];
  onChange: (value: TemplateStyle["lineHeight"]) => void;
};

export const LetterSpacingAction = ({
  lineHeight,
  onChange,
}: LetterSpacingActionProps) => {
  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable>
              <MdOutlineFormatLineSpacing size={20} />
            </Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent className="mt-4">
          <div className="mb-4">Line height ({ lineHeight ?? 0 }px)</div>
          <Slider
            className="w-full grow"
            value={[lineHeight ?? 0]}
            min={0.01}
            max={20}
            step={0.05}
            onValueChange={(value) => {
              onChange(value[0]);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
