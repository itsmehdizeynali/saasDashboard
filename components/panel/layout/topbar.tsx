"use client";

import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Heading from "@/components/generic/heading";
import dataPanelLayout from "@/mockData/panel/layout";
import usePanelStore from "@/store/panel/dashboard";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function PanelLayoutTopbar({ className = "" }) {
  const { panelData, chatUserData } = usePanelStore();
  const { pageNames } = dataPanelLayout(panelData);
  const path = usePathname();

  const router = useRouter();
  const changeRouter = (is: "forward" | "back") => {
    is === "forward" ? router.forward() : router.back();
  };

  const pageName: {
    name: string | undefined;
    avatar?: string | null;
    href?: string | null;
  } | null =
    pageNames.find((item) => path === item.href) ||
    (path.startsWith("/panel/chats/")
      ? { name: chatUserData?.name, avatar: chatUserData?.avatar }
      : null);

  return (
    <Card className={clsx("py-3 max-lg:p-2 flex items-center", className)}>
      <Btn
        onClick={() => changeRouter("back")}
        color="neutral-light"
        size="xs"
        icon="icon-left"
        square
        className="me-2"
      />
      <Btn
        onClick={() => changeRouter("forward")}
        color="neutral-light"
        size="xs"
        icon="icon-right"
        square
        className="me-2"
      />
      {pageName?.avatar && (
        <Image
          src={pageName.avatar}
          width={40}
          height={40}
          className="me-2 rounded-full"
          alt="avatar"
        />
      )}
      <Heading className="me-auto capitalize">{pageName?.name}</Heading>
      <Btn
        as={Link}
        href="/panel/notifications"
        color={path === "/panel/notifications" ? "primary" : "neutral-light"}
        size="sm"
        icon="icon-notifications"
        square
        rounded
        className={clsx(
          "sm:me-2 notice-after",
          {
            "pointer-events-none": path === "/panel/notifications",
          },
          { "after:hidden": panelData?.unreadNotificationsCount === 0 },
        )}
      />
      <Btn
        as={Link}
        href="/panel/chats"
        color={path === "/panel/chats" ? "primary" : "neutral-light"}
        size="sm"
        icon="icon-send"
        square
        rounded
        className={clsx(
          "max-sm:hidden notice-after",
          { "pointer-events-none": path === "/panel/chats" },
          { "after:hidden": panelData?.unreadMessagesCount === 0 },
        )}
      />
    </Card>
  );
}
