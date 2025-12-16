import { MdDelete } from "react-icons/md";
import { Clickable } from "../../common/clickable";

type DeleteActionProps = {
  onDelete: () => void;
};

export const DeleteAction = ({ onDelete }: DeleteActionProps) => {
  return (
    <div className="border-l px-2 text-red-600">
      <Clickable onClick={onDelete}>
        <MdDelete size={20} />
      </Clickable>
    </div>
  );
};
