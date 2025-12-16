import { CgFormatColor } from "react-icons/cg";
import { Clickable } from "../../common/clickable";
import {
  RandomColorPicker,
  type RandomColorPickerProps,
} from "../../common/randomColorPicker";
import type { TemplateStyle } from "../../schema";

type ColorActionProps = {
  color: TemplateStyle["color"];
  onChange: RandomColorPickerProps["onChange"];
};

export const TextColorAction = ({ color, onChange }: ColorActionProps) => {
  return (
    <div>
      <RandomColorPicker background={color} onChange={onChange}>
        <Clickable>
          <CgFormatColor size={20} />
        </Clickable>
      </RandomColorPicker>
    </div>
  );
};
