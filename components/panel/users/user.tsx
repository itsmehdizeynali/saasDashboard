"use client";

import Card from "@/components/generic/card";
import type { PanelUserType } from "../types";
import Image from "next/image";
import Text from "@/components/generic/text";
import Btn from "@/components/generic/btn";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardCreateChatService } from "@/services/dashboard";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function PanelUsersUser({ user }: { user: PanelUserType }) {
  const router = useRouter();

  const QueryClient = useQueryClient();

  const createChatMutation = useMutation({
    mutationFn: dashboardCreateChatService,
    onSuccess: (res) => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      QueryClient.invalidateQueries({ queryKey: ["chats_list"] });
      router.push(`/panel/chats/${res.id}`);
    },
  });

  const createChat = () => {
    createChatMutation.mutate(user?.id);
  };
  return (
    <Card hasBorder={false} className="max-w-[500px] max-lg:p-3 mx-auto">
      <div className="flex items-center">
        <div className="lg:w-15 w-13 lg:h-15 h-13 mb-2 relative me-auto bg-neutral-light flex items-center shrink-0 justify-center rounded-full overflow-hidden">
          {user?.avatar ? (
            <Image src={user?.avatar} fill alt="avatar" />
          ) : (
            <span className="text-sm uppercase">{user?.name[0]}</span>
          )}
        </div>
        <Btn
          className="icon-chat"
          rounded
          square
          onClick={createChat}
          variant="lightness"
        />
      </div>
      <ul>
        <li className="py-2 border-b last:border-b-0 border-b-neutral-light">
          <Text color="dim-lighter" size="xs" className="mb-1">
            name
          </Text>
          <Text size="md">{user?.name}</Text>
        </li>
        {!!user?.bio && (
          <li className="py-2 border-b last:border-b-0 border-b-neutral-light">
            <Text color="dim-lighter" size="xs" className="mb-1">
              bio
            </Text>
            <Text size="sm">{user?.bio}</Text>
          </li>
        )}
      </ul>
    </Card>
  );
}
