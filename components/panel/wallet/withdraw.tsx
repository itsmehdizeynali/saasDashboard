import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import { dashboardWalletTransactionService } from "@/services/dashboard";
import usePanelStore from "@/store/panel/dashboard";
import {
  walletSchema,
  type WalletForms,
} from "@/validations/panel/chargeWallet";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PanelWalletWithdraw() {
  const { panelData } = usePanelStore();

  const { register, formState, handleSubmit } = useForm({
    resolver: zodResolver(walletSchema),
  });

  const router = useRouter();

  const QueryClient = useQueryClient();

  const withdrawWalletMutation = useMutation({
    mutationFn: dashboardWalletTransactionService,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      router.push("/panel/wallet");
    },
    onError: () => {
      toast.error("Failed to withdraw from wallet");
    },
  });

  const handelWithdrawWallet = (data: WalletForms) => {
    const amount = Number(data.amount);
    withdrawWalletMutation.mutate({ amount, type: "WITHDRAW" });
  };

  return (
    <Card
      as="form"
      onSubmit={handleSubmit(handelWithdrawWallet)}
      className="mx-auto max-w-[400px]"
    >
      <Input
        wrapClasses="mb-4"
        type="number"
        label="amount"
        {...register("amount")}
        startSide={"$"}
        max={panelData?.walletBalance}
        showMsg={!!formState.errors.amount}
        msg={formState.errors.amount?.message}
      />
      <Btn loading={withdrawWalletMutation.isPending} className="w-full">withdraw</Btn>
    </Card>
  );
}
