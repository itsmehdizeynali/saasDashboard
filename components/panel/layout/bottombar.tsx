"use client";

import Btn from "@/components/generic/btn";
import usePanelStore from "@/store/panel/dashboard";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PanelLayoutBottombar({
  setShowSidebar,
}: {
  setShowSidebar: () => void;
}) {
  const path = usePathname();
  const { panelData } = usePanelStore();

  const items = [
    {
      icon: "icon-avatar",
      href: "/panel/profile",
    },
    {
      icon: "icon-send",
      href: "/panel/chats",
      className: `notice-after ${panelData?.unreadMessagesCount === 0 && "after:hidden"}`,
    },
    {
      icon: "icon-dollar",
      href: "/panel/wallet",
    },
    {
      icon: "icon-trash-can",
      href: "/panel",
    },
  ];

  return (
    <ul className="fixed z-30 flex bg-black rounded-full sm:hidden bottom-2.5 left-1/2 -translate-x-1/2 max-w-[350px] w-[calc(100%-20px)] p-2 border border-b-0 border-neutral-light">
      <li className="me-auto last:me-0">
        <Btn
          onClick={setShowSidebar}
          icon="icon-burger-menu"
          color="neutral-light"
          square
          rounded
        />
      </li>
      {items.map((item, index) => (
        <li
          key={index}
          className={clsx(
            "me-auto last:me-0",
            { "": path === item.href },
          )}
        >
          <Btn
            icon={item.icon}
            square
            color={path === item.href ? "primary" : "neutral-light"}
            rounded
            className={clsx( item?.className ? item.className : "")}
            as={Link}
            href={item.href}
          />
        </li>
      ))}
    </ul>
  );
}
