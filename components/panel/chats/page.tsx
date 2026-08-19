"use client";

import Heading from "@/components/generic/heading";
import type { ChatListItemType } from "../types";
import { dashboardChatsService } from "@/services/dashboard";
import usePanelStore from "@/store/panel/dashboard";
import getFormatDate from "@/utils/format-date";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import Loading from "@/components/generic/loading";
export default function PanelChatsPage() {
  const { panelData } = usePanelStore();

  const { data: chatsList, isLoading } = useQuery({
    queryKey: ["chats_list"],
    queryFn: dashboardChatsService,
  });


  if (isLoading) {
    return <Loading />;
  }
  return (
    <div>
      {chatsList &&
        chatsList.map((item: ChatListItemType, index: number) => (
          <Link
            href={`/panel/chats/${item.id}`}
            key={index}
            className="flex items-start w-full mb-2 p-3 rounded-xl bg-neutral hover:bg-neutral-dark transition-all"
          >
            <div className="lg:w-12 w-10 lg:h-12 h-10 me-3 flex items-center relative shrink-0 text-neutral-dark bg-white justify-center rounded-full">
              {item.partner.avatar ? (
                <Image
                  src={item.partner.avatar}
                  fill
                  alt="avatar"
                  className="rounded-full"
                />
              ) : (
                <span className="text-sm uppercase">
                  {item.partner.name[0]}
                </span>
              )}
              {item.unreadCount !== 0 && (
                <div className="absolute bottom-0 end-0 flex items-center justify-center text-xxs w-4 h-4 rounded-full bg-danger text-dim-dark">
                  {item.unreadCount}
                </div>
              )}
            </div>
            <div className="grow text-xs flex items-start text-dim-lighter min-w-0">
              <div className="grow min-w-0 pr-2">
                <Heading variant="h5" className="line-clamp-1">
                  {item.partner.name}
                </Heading>
                {!!item.lastMessage && (
                  <div className={clsx("text-sm line-clamp-1 mb-1")}>
                    {item.lastMessage.senderId === panelData?.user.id && (
                      <span className="text-primary me-1">you:</span>
                    )}
                    {item.lastMessage.content}
                  </div>
                )}
              </div>
              {!!item.lastMessage && (
                <div className="shrink-0">
                  {getFormatDate(item.lastMessage.createdAt)}
                </div>
              )}
            </div>
          </Link>
        ))}
    </div>
  );
}
