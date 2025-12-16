import clsx from "clsx";
import map from "lodash/map";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { accessibleOnClick } from "~/utills";

export type ImageGridLayoutProps = {
  showNoImages?: boolean;
  selected?: string | null;
  data: {
    title: string;
    url: string;
  }[];
  onSelect: (url: string | null) => void;
};

export const ImageGridLayout = ({
  showNoImages,
  data,
  selected,
  onSelect,
}: ImageGridLayoutProps) => {
  const mapData = data.map((t, index) => {
    return {
      url: t.url,
      title: t.title,
      size: index === 2 || index % 4 ? "vertical" : "normal",
      index,
    };
  });

  return (
    <div
      className="grid gap-2 grid-cols-2 grid-flow-dense"
      style={{
        gridTemplateRows: "repeat(auto-fill, minmax(auto, 150px))",
      }}
    >
      {showNoImages && (
        <div className="row-span-1">
          <div
            className="w-full h-full cursor-pointer border-1 bg-gray-50 text-xs rounded-md flex items-center justify-center"
            {...accessibleOnClick(() => onSelect(null))}
          >
            No background
          </div>
        </div>
      )}
      {map(mapData, (template) => {
        const isSelected = selected === template.url;
        return (
          <div className={clsx("min-h-20 flex flex-col gap-1",{
                "row-span-2": template.size === "vertical",
                "row-span-1": template.size === "vertical",
              })}>
            <div
              className={clsx(
                "grow cursor-pointer relative rounded-md overflow-hidden",
              )}
              key={template.url}
              {...accessibleOnClick(() => onSelect(template.url))}
            >
              <img className="w-full h-full" src={template.url} />
              {isSelected && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <IoCheckmarkCircleSharp size={24} className="text-green-400" />
                </div>
              )}
            </div>
            <div className="text-xs truncate">{template.title}</div>
          </div>
        );
      })}
    </div>
  );
};
