"use client";

import Card from "@/components/generic/card";
import { dashboardChallengesSingleService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import PanelChallengesSingleDetails from "./singleDetails";
import Loading from "@/components/generic/loading";

export default function PanelChallengesSinglePage() {
  const { id } = useParams();
  const { data,isLoading } = useQuery({
    queryKey: ["challenges_single"],
    queryFn: () => dashboardChallengesSingleService(id as string),
  });

  
  if(!data||isLoading){
    return <Loading/>
  }
  return <PanelChallengesSingleDetails item={data}/>;
}
