import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import Textarea from "@/components/generic/textarea";
import {
  adminChallengeSchema,
  type AdminChallengeForms,
} from "@/validations/panel/adminChallenge";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function PanelAdminChallengeForm({
  handleSubmitFn,
}: {
  handleSubmitFn: (data: AdminChallengeForms) => void;
}) {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<AdminChallengeForms>({
    resolver: zodResolver(adminChallengeSchema),
  });

  const submitFn = async (data: AdminChallengeForms) => {
    handleSubmitFn(data);
  };
  return (
    <Card
      as="form"
      onSubmit={handleSubmit(submitFn)}
      className="max-w-[450px] mx-auto"
    >
      <Input
        wrapClasses="mb-4"
        label="title"
        showMsg={!!errors.title?.message}
        msg={errors.title?.message}
        {...register("title")}
      />
      <Textarea
        wrapClasses="mb-4"
        label="description"
        showMsg={!!errors.description?.message}
        msg={errors.description?.message}
        {...register("description")}
      />
      <Input
        wrapClasses="mb-4"
        label="price"
        showMsg={!!errors.price?.message}
        msg={errors.price?.message}
        {...register("price")}
      />
      <Input
        wrapClasses="mb-4"
        label="reward"
        showMsg={!!errors.reward?.message}
        msg={errors.reward?.message}
        {...register("reward")}
      />
      <Input
        wrapClasses="mb-4"
        label="target"
        showMsg={!!errors.target?.message}
        msg={errors.target?.message}
        {...register("target")}
      />
      <Input
        wrapClasses="mb-6"
        label="duration"
        showMsg={!!errors.duration?.message}
        msg={errors.duration?.message}
        {...register("duration")}
      />
      <Btn type="submit" className="w-full">
        add
      </Btn>
    </Card>
  );
}
