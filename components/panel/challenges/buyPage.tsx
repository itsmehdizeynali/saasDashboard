"use client";

import type { PnaleChallengeType } from "@/components/panel/types";
import WidgetChallenge from "@/components/widget/challenge";
import { dashboardBuyChallengesListService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";

export default function PanelChallengesBuyPage() {
  const { data } = useQuery({
    queryKey: ["buy_challenges"],
    queryFn: dashboardBuyChallengesListService,
  });

  return (
    <div className="flex flex-wrap -m-2">
      {!!data &&
        data.map((item: PnaleChallengeType, index: number) => (
          <div key={index} className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 p-2">
            <WidgetChallenge item={item} />
          </div>
        ))}
    </div>
  );
}
