import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import { dashboardChallengesSinglePaymentService } from "@/services/dashboard";
import {
  challengePaymentSchema,
  type ChallengePaymentForms,
} from "@/validations/panel/challengePayment";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PanelChallangesPaymentForm({ id }: { id: string }) {
  const {
    register,
    formState: { errors },
    clearErrors,
    reset,
    setError,
    handleSubmit,
  } = useForm<ChallengePaymentForms>({
    resolver: zodResolver(challengePaymentSchema),
  });

  const QueryClient = useQueryClient();

  const paymentMutation = useMutation({
    mutationFn: dashboardChallengesSinglePaymentService,
    onMutate: () => {
      clearErrors("root");
    },
    onError: (err: AxiosError<{ error?: string }>) => {
      setError("amount",{message:err?.response?.data?.error})
    },
    onSuccess: (data) => {
      toast.success("payment is success");
      reset();
      QueryClient.invalidateQueries({ queryKey: ["challenges_single"] });
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
    },
  });

  const handelPay = async (data: ChallengePaymentForms) => {
    const amount = Number(data.amount);
    paymentMutation.mutate({ amount, id });
  };

  return (
    <Card
      className="md:max-w-[450px] md:mx-auto"
      as={"form"}
      onSubmit={handleSubmit(handelPay)}
    >
      <Input
        wrapClasses="mb-4"
        label="amount"
        {...register("amount")}
        showMsg={!!errors.amount?.message}
        msg={errors.amount?.message}
      />
      <Btn type="submit" loading={paymentMutation.isPending} size="sm">
        pay
      </Btn>
    </Card>
  );
}
