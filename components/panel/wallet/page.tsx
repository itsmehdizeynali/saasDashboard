"use client";

import Btn from "@/components/generic/btn";
import Link from "next/link";
import PanelWalletHeadBox from "./headBox";
import PanelWalletTransactions from "./transactions";
import PanelHeaderSection from "@/components/generic/panelHeaderSection";
import { useQuery } from "@tanstack/react-query";
import { dashboardWalletService } from "@/services/dashboard";

export default function PanelWalletPage() {
  const { data: wallet } = useQuery({
    queryKey: ["wallet"],
    queryFn: dashboardWalletService,
  });

  return (
    <div>
      <PanelWalletHeadBox balance={wallet?.balance} className="mb-section" />
      <PanelHeaderSection
        className="mb-4"
        endSide={
          <Btn
            as={Link}
            href="/panel/wallet/transactions"
            className="ms-auto"
            size="xs"
            iconPlace="end"
            variant="text"
            icon="icon-right-arrow"
          >
            show all
          </Btn>
        }
      >
        Transactions
      </PanelHeaderSection>
      <PanelWalletTransactions hasPagination={false} />
    </div>
  );
}
