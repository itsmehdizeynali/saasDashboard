"use client";

import PanelLayoutBottombar from "@/components/panel/layout/bottombar";
import PanelLayoutChats from "@/components/panel/layout/chats";
import PanelLayoutSidebar from "@/components/panel/layout/sidebar";
import PanelLayoutTopbar from "@/components/panel/layout/topbar";
import { dashboardBaseService } from "@/services/dashboard";
import usePanelStore from "@/store/panel/dashboard";
import { useQuery } from "@tanstack/react-query";
import { ReactNode, useEffect, useState } from "react";

type PanelLayoutPropsType = { children: ReactNode };

export default function PanelLayout({ children }: PanelLayoutPropsType) {
  const { updateData } = usePanelStore();

  const {data:panelData} = useQuery({
    queryKey:["panel_layout"],
    queryFn:dashboardBaseService
  });

  const [showSidebar,setShowSidebar]=useState(false)


  useEffect(()=>{
    updateData(panelData);
  },[panelData])
  

  const setShowSidebarFn=()=>{
setShowSidebar(!showSidebar)
  }
  
  return (
    <div className="h-screen lg:p-4 pb-0 lg:!pb-0 pe-0 bg-neutral-dark flex">
      {showSidebar&&
      <div className="backdrop" onClick={setShowSidebarFn}></div>
      }
      <PanelLayoutSidebar isShow={showSidebar}/>
      <div className="grow min-w-0 flex flex-col lg:p-4 p-3 bg-neutral-darker rounded-tl-3xl h-full relative">
        <PanelLayoutTopbar className="mb-4" />
        <div className="flex grow min-h-0">
          <div className="grow sm:mr-4 overflow-x-hidden overflow-y-auto hide-scrollbar max-sm:pb-12">{children}</div>
          <PanelLayoutChats />
        </div>
      </div>
        <PanelLayoutBottombar setShowSidebar={setShowSidebarFn}/>
    </div>
  );
}
