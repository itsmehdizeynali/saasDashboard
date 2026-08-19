"use client";

import Image from "next/image";
import type { PanelMessageType, PanelUserType } from "../types";
import getFormatDate from "@/utils/format-date";
import usePanelStore from "@/store/panel/dashboard";
import clsx from "clsx";
import Btn from "@/components/generic/btn";
import { useState, type MouseEvent } from "react";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardMessageService } from "@/services/dashboard";
import useChatStore from "@/store/panel/chat";
import Text from "@/components/generic/text";

export default function PanelMessageItem({
  message,
  user,
}: {
  message: PanelMessageType;
  user: PanelUserType;
}) {
  const { updateEditingMesssageData } = useChatStore();

  const [showBackdrop, setShowBackdrop] = useState(false);
  const [showActionsBox, setShowActionsBox] = useState(false);

  const QueryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => dashboardMessageService(message.id),
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["chat"] });
    },
  });

  const handelCopy = () => {
    navigator.clipboard.writeText(message.content);
    toast.success("copied");
  };

  const handelEdit = () => {
    updateEditingMesssageData({ id: message?.id, content: message?.content });
  };
  const handelDelete = () => {
    deleteMutation.mutate();
  };

  const handelShowBackdrop = () => {
    setShowBackdrop(!showBackdrop);
    setShowActionsBox(!showActionsBox);
  };
  const HandelShowActionsBox = (e: MouseEvent) => {
    e.preventDefault();
    setShowBackdrop(!showBackdrop);
    setShowActionsBox(!showActionsBox);
  };

  const { panelData } = usePanelStore();

  const isMe = panelData?.user?.id === message.senderId;

  return (
    <>
      <div
        className={clsx({ hidden: !showBackdrop }, "backdrop")}
        onClick={handelShowBackdrop}
      ></div>
      <div
        className={clsx("flex items-start max-w-3/4 mb-2", {
          "ms-auto flex-row-reverse": !isMe,
        })}
      >
        <div
          className={clsx(
            "w-10 h-10 flex items-center shrink-0 justify-center rounded-full overflow-hidden relative",
            isMe ? "bg-info-light text-info me-4" : "text-dim bg-neutral ms-4",
          )}
        >
          {!!user?.avatar ? (
            <Image src={user.avatar} fill alt="avatar" />
          ) : (
            <span className="text-sm uppercase">{user.name[0]}</span>
          )}
        </div>
        <div
          onContextMenu={HandelShowActionsBox}
          className="text-xxs text-dim-lighter min-w-0"
        >
          <div
            className={clsx(
              isMe ? "bg-info-light text-info" : "bg-neutral text-dim-dark",
              "rounded-xl px-3 lg:py-2.5 py-2 mb-1",
            )}
          >
            <Text size="sm" className="break-words grow">
              {message.content}
            </Text>
            {isMe && (
              <Text size="xs" className="ms-auto mt-0.5 w-fit">
                <i
                  className={clsx(message.isRead ? "icon-seen" : "icon-check")}
                ></i>
              </Text>
            )}
          </div>
          <div
            className={clsx("flex items-center", {
              "justify-end": !isMe,
            })}
          >
            {!!message.isEdited && <i className="icon-edit text-xxs me-1"></i>}
            {getFormatDate(message.createdAt)}
          </div>
        </div>
      </div>
      <div
        onClick={handelShowBackdrop}
        className={clsx(
          { hidden: !showActionsBox },
          "absolute top-1/2 -translate-y-1/2 overflow-hidden -translate-x-1/2 w-40 rounded-xl bg-neutral start-1/2 z-50",
        )}
      >
        {isMe && (
          <Btn
            icon="icon-edit11"
            size="sm"
            className="w-full rounded-none justify-start"
            color="neutral-light"
            variant="lightness"
            onClick={handelEdit}
          >
            edit
          </Btn>
        )}
        <Btn
          icon="icon-copy"
          onClick={handelCopy}
          size="sm"
          className="w-full rounded-none justify-start"
          color="neutral-light"
          variant="lightness"
        >
          copy
        </Btn>
        {isMe && (
          <Btn
            onClick={handelDelete}
            icon="icon-trash"
            size="sm"
            className="w-full rounded-none justify-start hover:!text-danger"
            color="neutral-light"
            variant="lightness"
          >
            delete
          </Btn>
        )}
      </div>
    </>
  );
}
