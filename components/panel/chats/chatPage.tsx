"use client";

import {
  dashboardChatItemService,
  dashboardSeenMessages,
} from "@/services/dashboard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { useEffect } from "react";
import usePanelStore from "@/store/panel/dashboard";
import type { AxiosError } from "axios";
import Loading from "@/components/generic/loading";
import PanelChatMessages from "./messages";
import PanelFormBox from "./formBox";


export default function PanelChatsChatPage() {
  const { updateChatUserData } = usePanelStore();

  const params = useParams();
  const chatId = params.id as string;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["chat", chatId],
    queryFn: () => dashboardChatItemService({ id: chatId }),
    enabled: !!chatId,
  });

  const QueryClient = useQueryClient();

  const seenMeggagesMutation = useMutation({
    mutationFn: dashboardSeenMessages,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
    },
  });

  useEffect(() => {
    if (isError && error) {
      const msg =
        (error as AxiosError<{ message: string }>)?.response?.data?.message ||
        error.message ||
        "error retrieving data";
      toast.error(msg);
    }
  }, [isError, error]);

  useEffect(() => {    
    updateChatUserData(data?.partner);
  }, [data]);

  useEffect(() => {
    seenMeggagesMutation.mutate(chatId);
  }, []);


  if (isLoading) return <Loading />;
  return (
    <div className="flex flex-col h-full">
      <div className="grow min-h-0 overflow-y-auto hide-scrollbar">
        {!!data.messages && (
          <PanelChatMessages messages={data.messages} users={data.users} />
        )}
      </div>
      <PanelFormBox chatId={chatId} />
    </div>
  );
}
