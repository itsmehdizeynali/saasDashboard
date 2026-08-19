import Btn from "@/components/generic/btn";
import Input from "@/components/generic/input";
import { useForm } from "react-hook-form";
import type { ChatFormBoxType } from "../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  dashboardMessageService,
  dashboardSendMessageService,
} from "@/services/dashboard";
import useChatStore from "@/store/panel/chat";
import toast from "react-hot-toast";

export default function PanelFormBox({ chatId }: { chatId: string }) {
  const { handleSubmit, reset, register, watch } = useForm<ChatFormBoxType>();

  const { editingMesssageData, clearEditingMesssageData } = useChatStore();
  const QueryClient = useQueryClient();

  const editMessageMutation = useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) =>
      dashboardMessageService(id, content),
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["chat"] });
    },
  });

  const sendMessageMutation = useMutation({
    mutationFn: (content: string) =>
      dashboardSendMessageService({ chatId, content }),
    onSuccess: (data) => {
      if (data) {
        QueryClient.invalidateQueries({ queryKey: ["chat", chatId] });
      }
    },
  });

  const handelSendData = (data: ChatFormBoxType) => {
    if (!!editingMesssageData) {
      editMessageMutation.mutate({
        id: editingMesssageData.id,
        content: data.content,
      });
    } else {
      sendMessageMutation.mutate(data.content);
    }
    clearEditingMesssageData();
    reset();
  };
  return (
    <form className="flex mb-2" onSubmit={handleSubmit(handelSendData)}>
      <Input
        {...register("content")}
        defaultValue={editingMesssageData?.content}
        wrapClasses="grow me-4"
      />
      <Btn icon="icon-send" square rounded disabled={!watch("content")} />
    </form>
  );
}
