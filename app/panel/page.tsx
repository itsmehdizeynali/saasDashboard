"use client";

import Btn from "@/components/generic/btn";
import PanelHeaderSection from "@/components/generic/panelHeaderSection";
import Link from "next/link";
import PanelWalletHeadBox from "@/components/panel/wallet/headBox";
import {
  dashboardBaseService,
  dashboardPerformanceService,
} from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import PanelDashboardPerformanceChart from "@/components/panel/dashboard/performanceChart";
import Card from "@/components/generic/card";
import Heading from "@/components/generic/heading";
import Text from "@/components/generic/text";
import type { PanelDashboardPerformanceType } from "@/components/panel/types";

export default function PanelDashboard() {
  const { data } = useQuery({
    queryKey: ["dashboard"],
    queryFn: dashboardBaseService,
  });
  

  return (
    <div>
      <PanelWalletHeadBox className="mb-4" balance={data?.walletBalance} />
      <PanelDashboardPerformanceChart totalChallenges={data?.totalChallenges}/>
    </div>
  );
}
