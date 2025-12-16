import { PlusIcon } from "lucide-react";
import { IoChevronDownSharp, IoChevronUpSharp } from "react-icons/io5";
import { MdOutlineCheckCircle } from "react-icons/md";
import { TbLayoutCollage } from "react-icons/tb";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Clickable } from "../common/clickable";
import { useDndStore } from "../store/dndStore";

export type SelectPageProps = {};

export const SelectPage = (props: SelectPageProps) => {
  const selectedPage = useDndStore((s) => s.currentPage);
  const totalPages = useDndStore((s) => s.maximumPages);
  const setSelectedPage = useDndStore((s) => s.setCurrentPage);
  const addNewPage = useDndStore((s) => s.addNewPage);

  const handleAddNewPage = (pageNumber: number) => {
    addNewPage(pageNumber);
  };

  return (
    <div>
      <div className="fixed bottom-2 right-2 z-10">
        <Popover>
          <PopoverTrigger asChild>
            <Clickable className="bg-gray-50 border">
              <div className="flex items-center gap-2">
                <TbLayoutCollage size={20} className="text-blue-500" />
              </div>
            </Clickable>
          </PopoverTrigger>
          <PopoverContent className="mr-4 max-w-60">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              return (
                <div
                  className="flex items-center cursor-pointer gap-2 border-b-1 p-2"
                  onClick={() => setSelectedPage(page)}
                  key={page}
                >
                  <Popover>
                    <PopoverTrigger asChild>
                      <Clickable className="bg-gray-50 border">
                        <PlusIcon size={20} />
                      </Clickable>
                    </PopoverTrigger>
                    <PopoverContent className="mr-4">
                      <div>
                        <Clickable onClick={() => handleAddNewPage(page - 1)}>
                          <div className="flex items-center gap-2">
                            <IoChevronUpSharp /> Add page before
                          </div>
                        </Clickable>
                        <Clickable onClick={() => handleAddNewPage(page + 1)}>
                          <div className="flex items-center gap-2">
                            <IoChevronDownSharp />
                            Add page after
                          </div>
                        </Clickable>
                      </div>
                    </PopoverContent>
                  </Popover>
                  {page} page
                  {page === selectedPage ? (
                    <MdOutlineCheckCircle
                      className="text-green-400"
                      size={20}
                    />
                  ) : null}
                </div>
              );
            })}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
