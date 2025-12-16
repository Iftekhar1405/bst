import { useState } from "react";
import { LogicModal } from "../logic/LogicModal";
import { useDndStore } from "../store/dndStore";
import { AutoAdjust } from "./actions/autoAdjust";
import { BackgroundColorAction } from "./actions/backgroundColor";
import { BoldAction } from "./actions/bold";
import { BorderAction } from "./actions/border";
import { BorderRadiusAction } from "./actions/borderRadius";
import { CapitalizeAction } from "./actions/capitalize";
import { DeleteAction } from "./actions/delete";
import { ElementLogic } from "./actions/ElementLogic";
import { FontFamilyAction } from "./actions/fontFamily";
import { FontSizeAction } from "./actions/fontSize";
import { LetterSpacingAction } from "./actions/letterSpacing";
import { LowercaseAction } from "./actions/lowercase";
import { PositionAction } from "./actions/position";
import { TextAlignAction } from "./actions/textAlign";
import { TextColorAction } from "./actions/textColor";
import { UnderlineAction } from "./actions/underline";
import { UppercaseAction } from "./actions/uppercase";
import { RotateAction } from "./actions/rotate";

export const ActiveItemAction = () => {
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const activeItem = useDndStore((s) =>
    activeDraggable ? s.items[activeDraggable] : null
  );

  const addActiveItemPropAction = useDndStore((s) => s.addActiveItemPropAction);
  const deleteItem = useDndStore((s) => s.deleteItem);
  const selectFontFamily = useDndStore((s) => s.selectFontFamily);
  const [isLogicModalOpened, setIsLogicModalOpened] = useState(false);
  const onOpenLogicModal = () => setIsLogicModalOpened(true);
  const onCloseLogicModal = () => setIsLogicModalOpened(false);

  if (!activeItem) return null;
  return (
    <div>
      <div>
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "0px",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9,
          }}
        >
          <div
            style={{
              padding: "4px 8px",
              borderRadius: "6px",
              boxShadow:
                "0px 0px 0px 1px rgba(64,87,109,.04),0px 6px 20px -4px rgba(64,87,109,.3)",
              background: "white",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <BackgroundColorAction
              color={activeItem.background}
              onChange={(c) => {
                addActiveItemPropAction({ background: c });
              }}
            />
            <BorderAction
              borderTopWidth={activeItem.border_t_w}
              borderBottomWidth={activeItem.border_b_w}
              borderLeftWidth={activeItem.border_l_w}
              borderRightWidth={activeItem.border_r_w}
              borderTopColor={activeItem.border_t_c}
              borderBottomColor={activeItem.border_b_c}
              borderLeftColor={activeItem.border_l_c}
              borderRightColor={activeItem.border_r_c}
              borderTopStyle={activeItem.borderTopStyle}
              borderBottomStyle={activeItem.borderBottomStyle}
              borderLeftStyle={activeItem.borderLeftStyle}
              borderRightStyle={activeItem.borderRightStyle}
              onChange={addActiveItemPropAction}
            />
            <BorderRadiusAction
              borderTopLeftRadius={activeItem.borderTopLeftRadius}
              borderTopRightRadius={activeItem.borderTopRightRadius}
              borderBottomLeftRadius={activeItem.borderBottomLeftRadius}
              borderBottomRightRadius={activeItem.borderBottomRightRadius}
              onChange={addActiveItemPropAction}
            />
            <FontFamilyAction
              fontFamily={activeItem.fontFamily}
              selectFamily={(family) => selectFontFamily(family, activeItem.id)}
            />
            <FontSizeAction
              fontSize={activeItem.fontSize}
              onChange={addActiveItemPropAction}
            />
            <TextColorAction
              color={activeItem.color}
              onChange={(c) => {
                addActiveItemPropAction({ color: c });
              }}
            />
            <BoldAction
              bold={activeItem.bold}
              onChange={(bold) => addActiveItemPropAction({ bold })}
            />
            <RotateAction rotate={activeItem.rotate} onChange={(v) => addActiveItemPropAction({ transformOrigin: 'center',rotate: v })} />
            <UnderlineAction
              underline={activeItem.underline}
              onChange={(underline) => addActiveItemPropAction({ underline })}
            />
            <TextAlignAction
              hAlign={activeItem.hAlign}
              onChange={(hAlign) => addActiveItemPropAction({ hAlign })}
            />
            <LetterSpacingAction
              lineHeight={activeItem.lineHeight}
              onChange={(value) => {
                addActiveItemPropAction({
                  lineHeight: value,
                });
              }}
            />
            <UppercaseAction
              textTransform={activeItem.textTransform}
              onChange={(value) =>
                addActiveItemPropAction({
                  textTransform: value,
                })
              }
            />
            <LowercaseAction
              textTransform={activeItem.textTransform}
              onChange={(value) =>
                addActiveItemPropAction({
                  textTransform: value,
                })
              }
            />
            <CapitalizeAction
              textTransform={activeItem.textTransform}
              onChange={(value) =>
                addActiveItemPropAction({
                  textTransform: value,
                })
              }
            />
            <AutoAdjust
              active={activeItem.autoAdjustText}
              onClick={() => {
                addActiveItemPropAction({
                  autoAdjustText: !activeItem.autoAdjustText,
                });
              }}
            />
            <PositionAction />
            <ElementLogic onOpen={onOpenLogicModal} />
            <DeleteAction
              onDelete={() => {
                deleteItem(activeItem.id);
              }}
            />
          </div>
        </div>
      </div>
      {isLogicModalOpened && (
        <LogicModal isOpen={true} onClose={onCloseLogicModal} />
      )}
    </div>
  );
};
