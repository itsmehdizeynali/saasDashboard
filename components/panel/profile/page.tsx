"use client";

import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Input from "@/components/generic/input";
import Text from "@/components/generic/text";
import Textarea from "@/components/generic/textarea";
import { authLogoutService } from "@/services/auth";
import { dashboardProfileService } from "@/services/dashboard";
import usePanelStore from "@/store/panel/dashboard";
import { profileSchema, type ProfileForms } from "@/validations/panel/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PanelProfilePage() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<ProfileForms>({
    resolver: zodResolver(profileSchema),
  });
  const { panelData } = usePanelStore();
  const [isDark, setIsDark] = useState<boolean>(
    panelData?.user.theme === "dark",
  );

  const QueryClient = useQueryClient();
  const router = useRouter();

  const sendProfileMutation = useMutation({
    mutationFn: dashboardProfileService,
    onSuccess: (data) => {
      toast.success("profile edited")
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
    },
  });
  const LogoutMutation = useMutation({
    mutationFn: authLogoutService,
    onSuccess: (data) => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      router.push("/auth/login");
    },
  });

  const setMode = () => {
    setIsDark(!isDark);
  };
  const handelEditProfile = (formData: ProfileForms) => {
    const theme = isDark ? "dark" : "light";
    sendProfileMutation.mutate({ ...formData, theme });
  };

  const handelLogout = () => {
    LogoutMutation.mutate();
  };

  return (
    <Card
      onSubmit={handleSubmit(handelEditProfile)}
      as="form"
      className="md:max-w-[500px] mx-auto"
    >
      <div className="flex items-center mb-4">
        <div className="lg:w-16 w-14 lg:h-16 h-14 shrink-0 relative rounded-full bg-neutral-light flex items-center justify-center me-4">
          {!!panelData?.user.avatar ? (
            <Image src={panelData?.user.avatar} fill alt="avatar" />
          ) : (
            <i className="icon-avatar lg:text-2xl text-xl"></i>
          )}
        </div>
        <input type="file" id="avatar" className="hidden" />
        <Btn
          type="submit"
          variant="text"
          color="dim"
          square
          rounded
          icon="icon-check-circle"
          className="ms-auto self-start"
          loading={sendProfileMutation.isPending}
        />
      </div>
      <Input
        wrapClasses="mb-4"
        {...register("name")}
        label="Name:"
        defaultValue={panelData?.user.name as string}
        showMsg={!!errors.name?.message}
        msg={errors.name?.message}
      />
      <Input
        wrapClasses="mb-4"
        {...register("email")}
        label="Email:"
        defaultValue={panelData?.user.email as string}
        showMsg={!!errors.email?.message}
        msg={errors.email?.message}
      />
      <Textarea
        wrapClasses="mb-4"
        {...register("bio")}
        label="Bio:"
        defaultValue={panelData?.user.bio as string}
        showMsg={!!errors.bio?.message}
        msg={errors.bio?.message}
      />
      <div className="flex items-center mb-4">
        <Text size="sm">Theme:</Text>
        <Btn
          color={isDark ? "neutral-light" : "primary"}
          icon={isDark ? "icon-dark" : "icon-light"}
          square
          className="ms-4"
          size="sm"
          onClick={setMode}
          as="div"
        />
      </div>
      <Btn
        icon="icon-logout"
        iconPlace="end"
        color="danger"
        variant="lightness"
        className="ms-auto"
        as={"div"}
        onClick={handelLogout}
        loading={LogoutMutation.isPending}
      >
        logout
      </Btn>
    </Card>
  );
}
