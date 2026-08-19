"use client";

import ChallengeStat from "@/components/stats/challenge";
import type { ChallengePurchasedType } from "@/components/stats/type";
import { dashboardChallengesService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";

export default function PanelChallengesPage() {
  const { data } = useQuery({
    queryKey: ["challenges"],
    queryFn: dashboardChallengesService,
  });


  return (
    <div className="-m-2 flex flex-wrap">
      {!!data &&
        data.map((item: ChallengePurchasedType, index: number) => (
          <div className="p-2 md:w-1/2 w-full" key={index}>
            <ChallengeStat item={item} />
          </div>
        ))}
    </div>
  );
}
