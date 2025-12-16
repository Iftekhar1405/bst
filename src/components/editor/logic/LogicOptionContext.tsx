import {
  createContext,
  useContext,
  useMemo,
  type PropsWithChildren,
} from "react";
import { useBstOptionHook } from "./OptionsHooks";

export type LogicOptionsContextType = {
  getOption: (
    fieldKey: string,
    searchValue: string,
    extraData: {
      isCustom?: boolean;
    }
  ) => Promise<LogicOptionsContextType["options"]["data"]>;
  options: {
    isLoading: boolean;
    data: {
      value: string;
      label: string;
    }[];
  };
};

const LogicOptionsContext = createContext<LogicOptionsContextType | null>(null);

export function useLogicOptionsContext() {
  const context = useContext(LogicOptionsContext);
  if (context === null) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}

export const LogicOptionsProvider = (props: PropsWithChildren) => {
  const bstOptionHook = useBstOptionHook();
  const contextValue = useMemo(() => bstOptionHook, [bstOptionHook]);

  return (
    <LogicOptionsContext.Provider value={contextValue}>
      {props.children}
    </LogicOptionsContext.Provider>
  );
};
