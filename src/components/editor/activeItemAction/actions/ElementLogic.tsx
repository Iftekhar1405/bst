import { PopoverContent } from "@radix-ui/react-popover";
import filter from "lodash/filter";
import map from "lodash/map";
import { useCallback } from "react";
import { MdDelete } from "react-icons/md";
import { TbLogicAnd, TbLogicOr } from "react-icons/tb";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Popover, PopoverTrigger } from "~/components/ui/popover";
import { Clickable } from "../../common/clickable";
import type { StyleLogic } from "../../schema";
import { useDndStore } from "../../store/dndStore";

type ElementLogicProps = {
  onOpen: () => void;
};

export const ElementLogic = ({ onOpen }: ElementLogicProps) => {
  const activeDraggable = useDndStore((s) => s.activeDraggable);
  const currentActiveElement = useDndStore((s) =>
    activeDraggable ? s.items[activeDraggable] : null
  );
  const addItemPropAction = useDndStore((s) => s.addItemPropAction);

  const handleDelete = useCallback(
    (id: StyleLogic["id"]) => {
      if (activeDraggable) {
        const filerLogics = filter(
          currentActiveElement?.styleLogic,
          (l) => l.id !== id
        );
        addItemPropAction({
          id: activeDraggable,
          props: {
            styleLogic: filerLogics,
          },
        });
      }
    },
    [activeDraggable, addItemPropAction, currentActiveElement?.styleLogic]
  );

  return (
    <Popover>
      <PopoverTrigger className="border-l px-2">
        <Clickable>
          <TbLogicAnd size={20} />
        </Clickable>
      </PopoverTrigger>
      <PopoverContent>
        <div className="mt-4 rounded min-w-[300px] bg-white p-2">
          <div className="flex flex-col items-stretch gap-3">
            {map(currentActiveElement?.styleLogic, (logic) => (
              <LogicCard handleDelete={handleDelete} logic={logic} />
            ))}
          </div>
          <Button className="w-full mt-4" onClick={onOpen}>
            Add New Logic
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

type LogicCardProps = {
  logic: StyleLogic;
  handleDelete: (id: StyleLogic["id"]) => void;
};

const LogicCard = ({ logic, handleDelete }: LogicCardProps) => {
  const title = logic.fieldKey;
  const onDelete = () => {
    handleDelete(logic.id);
  };
  return (
    <div className="flex justify-between items-center p-2 py-2 border-2 rounded-md border-gray-100 bg-gray-50 gap-2">
      <div className="flex items-center">
        <TbLogicOr className="text-purple-400 mr-2 text-2xl" />
        <div className="truncate max-w-[160px] text-sm">{title}</div>
      </div>
      <div className="flex">
        <Badge variant="outline" className="ml-2 ">
          {logic?.updateFields?.length} update
          {logic?.updateFields?.length > 2 && "s"}
        </Badge>
        <Button
          size="icon"
          variant="ghost"
          className="ml-2"
          onClick={onDelete}
        >
          <MdDelete />
        </Button>
      </div>
    </div>
  );
};
