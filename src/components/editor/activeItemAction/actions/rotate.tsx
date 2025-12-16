import { MdOutlineFormatLineSpacing, MdRotate90DegreesCcw } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Slider } from "~/components/ui/slider";
import { Clickable } from "../../common/clickable";
import type { TemplateStyle } from "../../schema";

type RotateActionProps = {
  rotate: TemplateStyle["rotate"];
  onChange: (value: TemplateStyle["rotate"]) => void;
};

export const RotateAction = ({
  rotate,
  onChange,
}: RotateActionProps) => {
  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Clickable>
              <MdRotate90DegreesCcw size={20} />
            </Clickable>
          </div>
        </PopoverTrigger>
        <PopoverContent className="mt-4">
          <div className="mb-4">Rotate ({ rotate ?? 0 }deg)</div>
          <Slider
            className="w-full grow"
            value={[rotate ?? 0]}
            min={0}
            max={360}
            step={0.5}
            onValueChange={(value) => {
              onChange(value[0]);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
