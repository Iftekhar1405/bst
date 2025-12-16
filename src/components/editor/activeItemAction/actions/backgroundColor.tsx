import {
  RandomColorPicker,
  type RandomColorPickerProps,
} from "../../common/randomColorPicker";

type BackgroundColorActionProps = {
  color?: string | null;
  onChange: RandomColorPickerProps["onChange"];
};

export const BackgroundColorAction = ({
  color,
  onChange,
}: BackgroundColorActionProps) => {
  return (
    <div>
      <RandomColorPicker
        width={30}
        height={30}
        background={color}
        rounded
        isRandomColor={false}
        onChange={onChange}
      />
    </div>
  );
};
