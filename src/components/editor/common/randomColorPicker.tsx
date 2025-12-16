import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEventHandler,
  type ReactNode,
} from "react";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdColorLens } from "react-icons/md";
import { accessibleOnClick } from "~/utills";

export type RandomColorPickerProps = {
  showIcon?: boolean;
  rounded?: boolean;
  background?: string | null;
  defaultValue?: string | null;
  width?: number;
  height?: number;
  isRandomColor?: boolean;
  children?: ReactNode;
  onChange: (color: string | null) => void;
};

export const RandomColorPicker = ({
  showIcon,
  width: width,
  height: height,
  rounded,
  background,
  defaultValue,
  isRandomColor,
  children,
  onChange,
}: RandomColorPickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const openColorPicker = useCallback(() => {
    inputRef.current?.click();
  }, [inputRef]);

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setValue(e.target.value);
    onChange(e.target.value);
  };

  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue);
    } else {
      setValue("");
    }
  }, [defaultValue]);

  return (
    <div>
      <div className="w-fit relative" {...accessibleOnClick(openColorPicker)}>
        {children ?? (
          <div
            className={clsx(
              "cursor-pointer w-10 h-10 flex items-center justify-center overflow-hidden",
              {
                "rounded-full": rounded,
                "rounded-md": !rounded,
              }
            )}
            style={{
              width: width ?? undefined,
              height: height ?? undefined,
              background:
                background ??
                "linear-gradient(45deg, black 25%, blue 50%, red 75%, yellow 100%)",
            }}
          >
            {showIcon ? (
              isRandomColor || defaultValue ? (
                <IoCheckmarkCircleSharp size={24} className="text-green-400" />
              ) : (
                <div className="font-md text-gray-400 z-2 absolute top-[50%] left-[50%] transform[translate(-50%)]">
                  <MdColorLens />
                </div>
              )
            ) : null}
          </div>
        )}
      </div>
      <div className="relative">
        <div className="absolute top-0 left-0 w-1 h-1 opacity-0 overflow-hidden">
          <input
            value={value}
            onChange={handleChange}
            ref={inputRef}
            type="color"
          />
        </div>
      </div>
    </div>
  );
};
