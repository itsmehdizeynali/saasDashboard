import Chip from "@/components/generic/chip";
import Table from "@/components/generic/table";
import Text from "@/components/generic/text";
import type { TableColumnsType } from "@/components/generic/types";
import { getFormatDateSecondary } from "@/utils/format-date";
import type {
  PanelWalletTransactionsType,
  TransactionType,
  TransactionTypes,
} from "../types";
import SetStatusColor from "@/utils/set-status-color";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardWalletTransactionsService } from "@/services/dashboard";
import { useEffect, useState } from "react";

export default function PanelWalletTransactions({
  hasPagination = true,
}: PanelWalletTransactionsType) {
  const [page, setPage] = useState<number>(1);

  const setAmountColor = (type: TransactionTypes) => {
    return type === "DEPOSIT" || type === "REWARD"
      ? "success"
      : type === "WITHDRAW" ||
          type === "CHALLENGE_PURCHASE" ||
          type === "CHALLENGE_PAYMENT"
        ? "danger"
        : "warning";
  };

  const QueryClient = useQueryClient();

  const { data: transactions } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => dashboardWalletTransactionsService({ page, limit: 10 }),
  });

  const columns: TableColumnsType<TransactionType>[] = [
    {
      key: "id",
      label: "id",
    },
    {
      key: "amount",
      label: "amount",
      renderCell: (row) => (
        <Text size="sm" color={setAmountColor(row.type)}>
          ${row.amount}
        </Text>
      ),
    },
    {
      key: "type",
      label: "type",
    },
    {
      key: "description",
      label: "description",
    },
    {
      key: "status",
      label: "status",
      renderCell: (row) => (
        <Chip color={SetStatusColor(row.status)}>{row.status}</Chip>
      ),
    },
    {
      key: "createdAt",
      label: "createdAt",
      renderCell: (row) => (
        <Text size="sm" color="dim-light">
          {getFormatDateSecondary(row.createdAt)}
        </Text>
      ),
    },
  ];

  const refreshData = (num?: number) => {
    if (num) {
      setPage(num);
    }
    QueryClient.invalidateQueries({ queryKey: ["transactions"] });
  };

  useEffect(() => {
    QueryClient.invalidateQueries({ queryKey: ["transactions"] });
  }, [page]);
  return (
    <Table
      refreshData={refreshData}
      columns={columns}
      data={transactions?.transactions}
      hasPagination={hasPagination && transactions?.pagination?.totalPages > 1}
      paginationTotal={transactions?.pagination?.totalPages}
      paginationCurrent={page}
    />
  );
}
