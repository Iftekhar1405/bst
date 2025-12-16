import React, { useCallback, useMemo } from "react";

import clsx from "clsx";
import find from "lodash/find";
import map from "lodash/map";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { RiUploadCloudLine } from "react-icons/ri";
import { Button } from "~/components/ui/button";
import { CertificateThemeFileType } from "~/schema";
import { accessibleOnClick } from "~/utills";
import {
  RandomColorPicker,
  type RandomColorPickerProps,
} from "../common/randomColorPicker";
import { useDndStore, type EditorDndStore } from "../store/dndStore";
import { UploadFileModal } from "../uploadFileModal";
import { ImageGridLayout } from "./imageGridLayout";
import { shadeColor } from "./utils";

const fontColorsArray = [
  "#FED7D7",
  "#FEEBC8",
  "#FEFCBF",
  "#C6F6D5",
  "#B2F5EA",
  "#BEE3F8",
  "#C4F1F9",
  "#E9D8FD",
  "#FED7E2",
  "#EDF2F7",
  "#FFFFFF",
  "#000000",
];
const bgColorArray = [
  "#d7007a",
  "#ffa500",
  "#fff700",
  "#150485",
  "#590995",
  "#C62A88",
  "#03C4A1",
  "#0B2447",
  "#4C0027",
  "#FFFFFF",
  "#000000",
  "#00",
];

type BackgroundSelectProps = {
  handleSelect: (payload: EditorDndStore["background"]) => void;
  background: EditorDndStore["background"];
};

const BackgroundSelector = (props: BackgroundSelectProps) => {
  const { handleSelect, background } = props;

  return (
    <div className="overflow-auto p-4 bg-white h-full">
      <h1 className="text-md mb-2">Background</h1>
      <Colors background={background} handleSelect={handleSelect} />
      <BackgroundImage background={background} handleSelect={handleSelect} />
    </div>
  );
};

type ColorsProps = {
  handleSelect: (payload: EditorDndStore["background"]) => void;
  background: EditorDndStore["background"];
  title?: string;
  colorFor?: "font" | "background";
  isRound?: boolean;
};

export const Colors = ({
  handleSelect,
  background,
  colorFor = "font",
  isRound,
}: ColorsProps) => {
  const colorPalate = useMemo(
    () => (colorFor === "font" ? fontColorsArray : bgColorArray),
    [colorFor]
  );
  const onClick: RandomColorPickerProps["onChange"] = useCallback(
    (color) => {
      let newColor = color;
      if (color === background.color && background.type === "color")
        newColor = null;
      console.log("Seelect new colo", newColor);
      handleSelect({ type: "color", color: newColor, image: null });
    },
    [handleSelect, background]
  );

  const isRandomColor = useMemo(
    () =>
      background.type === "color" &&
      background.color &&
      !find(colorPalate, (c) => c === background.color)
        ? true
        : false,
    [background, colorPalate]
  );
  return (
    <div>
      <div className="flex flex-wrap">
        {map(colorPalate, (c) => {
          const isSelected =
            background.type === "color" && background.color === c;
          console.log("isSelected", isSelected);
          return (
            <div key={c} className="p-1">
              <div
                {...accessibleOnClick(() => onClick(c))}
                className={clsx(
                  "cursor-pointer w-10 h-10 border-1 h-md flex items-center justify-center",
                  {
                    "rounded-md": isRound,
                    "rounded-full": isRound,
                  }
                )}
                style={{
                  backgroundColor: c,
                  borderColor: shadeColor(c, -0.1),
                }}
              >
                {isSelected && (
                  <IoCheckmarkCircleSharp
                    size={24}
                    className="text-green-400"
                  />
                )}
              </div>
            </div>
          );
        })}
        <div className="p-1">
          <RandomColorPicker
            defaultValue={isRandomColor ? background.color : null}
            isRandomColor={isRandomColor}
            onChange={onClick}
            showIcon
          />
        </div>
      </div>
    </div>
  );
};

type BackgroundImageProps = {
  handleSelect: (payload: EditorDndStore["background"]) => void;
  background: EditorDndStore["background"];
};

const BackgroundImage = ({
  handleSelect,
  background,
}: BackgroundImageProps) => {
  const templatesData = useDndStore((s) => s.templateBackgrounds);

  const templateImages = useMemo(() => {
    return templatesData.map((t) => ({
      url: t.url,
      title: t.title,
    }));
  }, [templatesData]);

  const handleTemplateSelect = useCallback(
    (t: string | null) => {
      handleSelect({ type: "template", image: t, color: null });
    },
    [handleSelect]
  );
  return (
    <div className="mt-4">
      <div className="mb-5 flex justify-between items-center">
        <h3 className="text-sm">Templates</h3>
        <UploadFileModal type={CertificateThemeFileType.THEME}>
          <Button>
            <RiUploadCloudLine />
            Upload image
          </Button>
        </UploadFileModal>
      </div>
      <ImageGridLayout
        showNoImages
        data={templateImages}
        onSelect={handleTemplateSelect}
        selected={background.type === "template" ? background.image : null}
      />
    </div>
  );
};

export const BackgroundSelect = React.memo(BackgroundSelector);
