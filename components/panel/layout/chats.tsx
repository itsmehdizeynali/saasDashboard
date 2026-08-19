"use client";

import Card from "@/components/generic/card";
import Loading from "@/components/generic/loading";
import { dashboardChatsService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import type { ChatListItemType } from "../types";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function PanelLayoutChats() {
  const { data: chatsList, isLoading } = useQuery({
    queryKey: ["chats_list"],
    queryFn: dashboardChatsService,
  });

  const path = usePathname();

  if (isLoading) {
    <Loading />;
  }
  return (
    <Card className="!p-2 h-full overflow-y-auto overflow-x-hidden hide-scrollbar shrink-0 max-sm:hidden">
      {chatsList &&
        chatsList.map((item: ChatListItemType, index: number) => (
          <div key={index} className="relative mb-3 last:mb-0">
            {item.unreadCount !== 0 && (
              <div className="absolute bottom-0 end-0 z-10 flex items-center justify-center text-xxs w-4 h-4 rounded-full bg-danger text-dim-dark">
                {item.unreadCount}
              </div>
            )}
            <Link
              href={`/panel/chats/${item.id}`}
              className={clsx(
                "lg:w-11 w-9 lg:h-11 h-9 rounded-full relative flex items-center justify-center bg-neutral-light hover:bg-primary-light transition-all overflow-hidden",
                {
                  "bg-primary pointer-events-none":
                    path === `/panel/chats/${item.id}`,
                },
              )}
            >
              {item.partner.avatar ? (
                <Image src={item.partner.avatar} fill alt="profile" />
              ) : (
                <span className="text-dim text-sm uppercase">
                  {item.partner.name[0]}
                </span>
              )}
            </Link>
          </div>
        ))}
    </Card>
  );
}
