import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { Clickable } from "../../common/clickable";

type AutoAdjustProps = {
  active?: boolean;
  onClick?: () => void;
};

export const AutoAdjust = ({ active, onClick }: AutoAdjustProps) => {
  return (
    <div className="ml-2 pl-2 border-l">
      <Tooltip>
        <TooltipTrigger>
          <Clickable active={active} onClick={onClick}>
            <HiMiniAdjustmentsHorizontal size={20} />
          </Clickable>
        </TooltipTrigger>
        <TooltipContent>Auto adjust text</TooltipContent>
      </Tooltip>
    </div>
  );
};
