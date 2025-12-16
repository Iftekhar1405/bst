import { useDndStore } from "../store/dndStore";

type MarginBoxProps = {};

export const MarginBox = ({}: MarginBoxProps) => {
  const pageDetails = useDndStore((s) => s.pageDetails);
  return (
    <>
      {/* Top border */}
      <div
        style={{
          position: "absolute",
          top: (pageDetails.pageMarginTop ?? 0) - 3,
          left: pageDetails.pageMarginLeft ?? 0,
          width:
            pageDetails.width -
            (pageDetails.pageMarginLeft ?? 0) -
            (pageDetails.pageMarginRight ?? 0),
          borderTopWidth: 3,
          borderStyle: "dashed",
          borderColor: "#80808033",
          zIndex: 99,
        }}
      />
      {/* Right border */}
      <div
        style={{
          position: "absolute",
          top: pageDetails.pageMarginTop ?? 0,
          left: (pageDetails.pageMarginLeft ?? 0) - 3,
          height:
            pageDetails.height -
            (pageDetails.pageMarginTop ?? 0) -
            (pageDetails.pageMarginBottom ?? 0),
          borderLeftWidth: 3,
          borderStyle: "dashed",
          borderColor: "#80808033",
          zIndex: 99,
        }}
      />
      {/* Bottom border */}
      <div
        style={{
          position: "absolute",
          top: pageDetails.height -
            (pageDetails.pageMarginBottom ?? 0),
          left: pageDetails.pageMarginLeft ?? 0,
          width:
            pageDetails.width -
            (pageDetails.pageMarginLeft ?? 0) -
            (pageDetails.pageMarginRight ?? 0),
          borderTopWidth: 3,
          borderStyle: "dashed",
          borderColor: "#80808033",
          zIndex: 99,
        }}
      />
      {/* Right border */}
      <div
        style={{
          position: "absolute",
          top: 
            (pageDetails.pageMarginTop ?? 0),
          left: pageDetails.width - (pageDetails.pageMarginRight ?? 0),
          height:
            pageDetails.height -
            (pageDetails.pageMarginTop ?? 0) -
            (pageDetails.pageMarginBottom ?? 0),
          borderLeftWidth: 3,
          borderStyle: "dashed",
          borderColor: "#80808033",
          zIndex: 99,
        }}
      />
    </>
  );
};
