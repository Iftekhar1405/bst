import lowerCase from "lodash/lowerCase";
import startCase from "lodash/startCase";
import toLower from "lodash/toLower";
import upperCase from "lodash/upperCase";
import { ElementStylesTypes } from "../constant/common";
import { ELEMENT_TYPES, type EditorItem } from "../schema";

type EditorItemContentProps = {
  w?: number;
  h?: number;
  item: EditorItem;
};

export const EditorItemContent = ({ w, h, item }: EditorItemContentProps) => {
  const width = w ?? (item?.w || 0);
  const height = h ?? (item?.h || 0);
  return (
    <>
      {item.type === ELEMENT_TYPES.svg ? (
        <RenderSvgIcon width={width} height={height} item={item} />
      ) : item.type === ELEMENT_TYPES.image ? (
        <img
          data-itemkey={item.id}
          src={item.src ?? ""}
          style={{ width: "100%", height: "100%" }}
        />
      ) : item.type === ELEMENT_TYPES.qrCode ||
        item.type === ELEMENT_TYPES.sign ||
        item.type === ELEMENT_TYPES.barCode ? (
        <img
          data-itemkey={item.id}
          src={item.src ?? ""}
          style={{ width: "100%", height: "100%" }}
        />
      ) : item[ElementStylesTypes.italic] ? (
        <i>
          <CapitalizeContainer item={item} />
        </i>
      ) : (
        <CapitalizeContainer item={item} />
      )}
    </>
  );
};

const CapitalizeContainer = ({ item }: { item: EditorItem }) => {
  return (
    <>
      {item[ElementStylesTypes.textTransform] ? (
        <>
          {item[ElementStylesTypes.textTransform] === "uppercase"
            ? upperCase(item.name ?? "")
            : item[ElementStylesTypes.textTransform] === "lowercase"
              ? lowerCase(item.name ?? "")
              : item[ElementStylesTypes.textTransform] === "capitalize"
                ? startCase(toLower(item.name ?? ""))
                : item.name}
        </>
      ) : (
        item.name
      )}
    </>
  );
};

type RenderSvgIconProps = {
  item: EditorItem;
  width: number;
  height: number;
};

const RenderSvgIcon = ({ item, width, height }: RenderSvgIconProps) => {
  const widthRatio = width / (item.svgWidth ?? 1);
  const heightRatio = height / (item.svgHeight ?? 1);

  return (
    <div>
      <div
        style={{
          width: width + "px",
          height: height + "px",
        }}
      >
        <svg
          data-itemkey={item.id}
          width={item.svgWidth}
          height={item.svgHeight}
          style={{
            transformOrigin: "0px 0px",
            transform: `scale( ${widthRatio}, ${heightRatio})`,
          }}
        >
          {item.paths?.map((path, index) => {
            return (
              <path
                key={index + path.data}
                fill={item[ElementStylesTypes.svgFillColor]}
                strokeWidth={item.svgStrokeWidth}
                stroke={item.color ?? undefined}
                d={path.data}
              ></path>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
