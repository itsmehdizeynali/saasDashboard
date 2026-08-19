import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import { dashboardWalletTransactionService } from "@/services/dashboard";
import {
  walletSchema,
  type WalletForms,
} from "@/validations/panel/chargeWallet";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PanelWalletCharge() {
  const { register, setError,formState, handleSubmit } = useForm({
    resolver: zodResolver(walletSchema),
  });

  const QueryClient = useQueryClient();
  const router = useRouter();

  const chargeWalletMutation = useMutation({
    mutationFn: dashboardWalletTransactionService,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      router.push("/panel/wallet");
    },
    onError: (err: AxiosError<{ error?: string }>) => {
      setError("amount",{message:err?.response?.data?.error})
    },
  });

  const handelChargeWallet = (data: WalletForms) => {
    const amount = Number(data.amount);
    chargeWalletMutation.mutate({ amount, type: "DEPOSIT" });
  };

  return (
    <Card
      as="form"
      onSubmit={handleSubmit(handelChargeWallet)}
      className="mx-auto max-w-[400px]"
    >
      <Input
        wrapClasses="mb-4"
        type="number"
        label="amount"
        {...register("amount")}
        startSide={"$"}
        showMsg={!!formState.errors.amount}
        msg={formState.errors.amount?.message}
      />
      <Btn loading={chargeWalletMutation.isPending} className="w-full">charge</Btn>
    </Card>
  );
}
