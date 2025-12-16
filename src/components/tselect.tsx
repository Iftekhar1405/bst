import Downshift from "downshift";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Input } from "./ui/input";

export const TSelect = ({
  value,
  onChange,
  placeholder,
  items,
  className,
  showClearSelection = true,
}: any) => {
  const [isMounted, setIsMounted] = useState(false);
  const [menuStyles, setMenuStyles] = useState({});
  const inputRef = useRef<HTMLDivElement>(null);
  const isClient = typeof window !== "undefined";
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || !isClient) return null;

  return (
    <Downshift
      selectedItem={value}
      onChange={(selection) => onChange(selection)}
      itemToString={(item) => (item ? item.label : "")}
      onStateChange={({ isOpen }) => {
        if (isOpen && inputRef.current) {
          const rect = inputRef.current.getBoundingClientRect();
          setMenuStyles({
            position: "absolute",
            top: rect.bottom + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            zIndex: 9999,
          });
        }
      }}
    >
      {({
        getInputProps,
        getItemProps,
        getLabelProps,
        getMenuProps,
        isOpen,
        clearSelection,
        openMenu,
        getRootProps,
        selectItem,
        inputValue,
        highlightedIndex,
        selectedItem,
      }) => {
        const inputV = inputValue as any;
        const inputValueString =
          typeof inputValue === "string"
            ? inputValue
            : inputV?.label ?? "";

        return (
          <div className={className || ""} suppressHydrationWarning>
            <div className="flex items-center" ref={inputRef}>
              <div
                className="w-full relative"
                {...getRootProps({}, { suppressRefError: true })}
              >
                <Input
                  placeholder={placeholder || "Search"}
                  onFocus={() => openMenu()}
                  {...getInputProps()}
                  value={inputValueString}
                  className={selectedItem && showClearSelection ? "pr-8" : ""} // Add padding for clear button
                />
                {selectedItem && showClearSelection && (
                  <X
                    className="absolute w-4 right-2 top-1/2 -translate-y-1/2 text-foreground hover:text-gray-600 cursor-pointer"
                    onClick={() => clearSelection()}
                  />
                )}
              </div>
            </div>

            {isOpen &&
              createPortal(
                <ul
                  {...getMenuProps()}
                  style={menuStyles}
                  className="rounded max-h-[200px] shadow-sm bg-white border mt-1 overflow-y-auto max-w-[90vw]"
                >
                  {items
                    ?.filter(
                      (item: any) =>
                        !inputValueString ||
                        item.label
                          ?.toLowerCase()
                          .includes(inputValueString.toLowerCase()) ||
                        item.value
                          ?.toLowerCase()
                          .includes(inputValueString.toLowerCase())
                    )
                    .map((item: any, index: number) => (
                      <li
                        {...getItemProps({
                          key: item.value,
                          index,
                          item,
                          className: `py-2 px-2 text-sm cursor-pointer ${highlightedIndex === index
                            ? "bg-gray-50 font-semibold"
                            : "bg-white"
                            }`,
                        })}
                      >
                        {item.label}
                      </li>
                    ))}
                </ul>,
                document.body
              )}
          </div>
        );
      }}
    </Downshift>
  );
};