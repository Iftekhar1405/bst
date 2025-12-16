import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEventHandler,
} from "react";
import { Input } from "~/components/ui/input";

const CustomAttributeVariableSeparator = '##';

type SuggestVariableInputProps = {
  fieldOptions: {
    title: string;
    value: string;
  }[];
  value: string;
  inputProps: ComponentProps<"input">;
  onChange: (value: string) => void;
};

export const SuggestVariableInput = ({
  fieldOptions,
  inputProps,
  value,
  onChange,
}: SuggestVariableInputProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const INPUT_PADDING = 10;
  const [inputValue, setInputValue] = useState(value);
  const [searchOptText, setSearchOptText] = useState<string | null>(null);
  const [caretPos, setCaretPos] = useState({
    positionX: 0,
    lastCaretLocation: 0,
  });

  const filterOptions = useMemo(() => {
    const searchLower = searchOptText?.toLowerCase();
    return searchLower === undefined
      ? fieldOptions
      : fieldOptions.filter((o) => o.title.toLowerCase().includes(searchLower));
  }, [searchOptText, fieldOptions]);

  useEffect( () => {
    setInputValue(value);
  },[value])

  const handleAddText = (newValue: string) => {
    const lastCaretLocation = caretPos.lastCaretLocation;
    const newText =
      value.slice(0, lastCaretLocation - 1) +
      CustomAttributeVariableSeparator + newValue + CustomAttributeVariableSeparator +
      value.slice(
        lastCaretLocation + (searchOptText ? searchOptText.length : 0)
      ) +
      " ";
    onChange(newText);
    setSearchOptText(null);
  };

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
    const value = e.currentTarget.value;
    const caretPosition = e.currentTarget.selectionStart;
    const currentCaretEndText = value.slice(0, caretPosition ?? 0);
    let lastText = currentCaretEndText.split(" ").at(-1);
    const isShowOpt = lastText?.startsWith("/");
    if (isShowOpt && boxRef.current && caretPosition && lastText) {
      boxRef.current.innerText = currentCaretEndText.slice(0, caretPosition);
      const lefPos = Math.min(
        boxRef.current.clientWidth + INPUT_PADDING * 2,
        e.currentTarget.clientWidth
      );
      setCaretPos((p) => ({
        positionX: lefPos,
        lastCaretLocation:
          lastText.length === 1 ? caretPosition : p.lastCaretLocation,
      }));
      setSearchOptText(lastText.slice(1));
    } else {
      setSearchOptText(null);
    }
    setInputValue(value);
    onChange(value);
  };

  return (
    <div className="relative">
      <Input
        {...inputProps}
        value={inputValue}
        style={{
          padding: `0px ${INPUT_PADDING + "px"}`,
        }}
        onKeyUp={handleKeyDown}
        type="text"
        placeholder="name"
      />
      <div
        style={{
          whiteSpace: "pre",
          opacity: 0,
          position: "absolute",
        }}
        ref={boxRef}
      ></div>
      {searchOptText && (
        <div
          style={{
            minWidth: 300,
            maxHeight: 200,
            overflowY: "auto",
            zIndex: 99,
            position: "absolute",
            top: "50%",
            left: caretPos.positionX + "px",
            background: "white",
          }}
          className="border border-gray-200"
        >
          {filterOptions.map((opt) => (
            <div
              onClick={() => handleAddText(opt.value)}
              style={{
                cursor: "pointer",
                padding: 2,
              }}
              className="hover:bg-gray-200 font-sm border border-gray-200"
            >
              {" "}
              {opt.title}{" "}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
