import clsx from "clsx";
import { useState, type ReactNode } from "react";
import { accessibleOnClick } from "~/utills";
import { useDndStore } from "../store/dndStore";
import { BackgroundSelect } from "./backgroundSelector";
import { EditorImages } from "./editorImages";
import { EditorElements } from "./elements";
import { SidebarItemDetails, SidebarTabs } from "./utils";
import { Layout } from "./layout";
import { RiCloseLine } from "react-icons/ri";
import { Clickable } from "../common/clickable";

export const Sidebar = () => {
  const [activeTab, setActiveTab] = useState<{ tab: SidebarTabs | null, isClicked: boolean }>({ tab: null, isClicked: false }); 

  const setBackground = useDndStore((s) => s.setBackground);
  const background = useDndStore((s) => s.background);

  const changeTab: SidebarItemProps['onChangeTab'] = (tab, clicked) => {
    if(activeTab.isClicked && clicked === undefined) return;
    setActiveTab({tab, isClicked: clicked ?? activeTab.isClicked});
  };

  const tabComponents: Record<SidebarTabs, ReactNode> = {
    [SidebarTabs.Elements]: <EditorElements />,
    [SidebarTabs.Background]: (
      <BackgroundSelect background={background} handleSelect={setBackground} />
    ),
    [SidebarTabs.Images]: <EditorImages />,
    [SidebarTabs.Layout]: <Layout />,
  };

  return (
    <div className="flex group relative">
      <div className="border-r">
        {Object.values(SidebarTabs).map((key) => {
          const value = SidebarItemDetails[key];
          return (
            <div key={key}>
              <SidebarItem
                key={key}
                type={key}
                isActive={activeTab.tab === key}
                title={value.title}
                icon={value.icon}
                filled={value.filled}
                onChangeTab={changeTab}
              />
            </div>
          );
        })}
      </div>
      <div style={{
        maxHeight: 'calc(100vh-16px)',
        boxShadow:"0px 0px 0px 1px rgba(64,87,109,.04),0px 6px 20px -4px rgba(64,87,109,.3)",
      }} className={clsx("overflow-auto bg-white absolute delay-0 opacity-0 w-[350px] transition-[left,opacity] left-[90%] top-0 bottom-1 p-2 rounded-lg m-2", {
        "left-[100%] opacity-100 z-[20]": activeTab.isClicked && activeTab.tab,
        "opacity-100 z-[20] delay-300 left-[100%]": activeTab.tab,
        
      })}> 
        {activeTab.tab ? <div>
          <div className="flex justify-end pt-1 px-1" >
            <Clickable onClick={() => setActiveTab({tab: null, isClicked: false})}>
              <RiCloseLine size={20} />
            </Clickable>
          </div>
        {tabComponents[activeTab.tab]}</div> : null}
      </div>
    </div>
  );
};

type SidebarItemProps = {
  isActive: boolean;
  type: SidebarTabs;
  title: string;
  icon: ReactNode;
  filled: ReactNode;
  onChangeTab:  (tab: SidebarTabs | null, clicked?: boolean) => void;
};

const SidebarItem = ({
  isActive,
  type,
  title,
  icon,
  filled,
  onChangeTab,
}: SidebarItemProps) => {
  return (
    <div
      className="px-4 py-4 cursor-pointer text-gray-500 focus:text-gray-800 hover:text-gray-700"
      onMouseOver={() => onChangeTab(type)}
      onMouseLeave={() => onChangeTab(null)}
      {...accessibleOnClick(() => onChangeTab(type, true))}
    >
      <div
        className={clsx("flex justify-center items-center gap-2", {
          "text-gray-800": isActive,
        })}
      >
        {isActive ? filled : icon}
      </div>
      <div
        className={clsx("text-xs mt-2 font-medium text-center", {
          "text-gray-800": isActive,
        })}
      >
        {title}
      </div>
    </div>
  );
};
