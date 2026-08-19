"use client";

import Chip from "@/components/generic/chip";
import Logo from "@/components/generic/logo";
import dataPanelLayout from "@/mockData/panel/layout";
import usePanelStore from "@/store/panel/dashboard";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PanelLayoutSidebar({
  isShow = false,
}: {
  isShow: boolean;
}) {
  const { panelData } = usePanelStore();
  const { menuItems } = dataPanelLayout(panelData);

  const route = usePathname();

  return (
    <div
      className={clsx(
        "lg:w-[220px] h-full shrink-0 lg:me-4 max-lg:p-3 max-sm:fixed max-sm:-start-full max-sm:top-0 max-sm:z-50 transition-all max-lg:bg-neutral",
        { "!start-0": isShow },
      )}
    >
      <div className="flex flex-col pb-4 max-lg:pb-0 h-full">
        <Logo hasText className="mb-4 max-lg:hidden" />
        <Logo className="mb-4 lg:hidden" size="sm" />
        <div className="grow min-h-0 flex flex-col">
          <ul className="grow mb-4 overflow-y-auto custom-scroll">
            {menuItems.map((item, index) => (
              <li key={index} className="mb-1 last:mb-0">
                <Link
                  className={clsx(
                    "flex items-center max-lg:justify-center capitalize text-sm py-2.5 lg:px-3 rounded-lg hover:bg-primary-light/70 transition-all border border-transparent [&.active]:bg-primary-light [&.active]:border-primary/40",
                    { active: route === item.href },
                  )}
                  href={item.href}
                >
                  <i className={clsx("text-sm lg:me-2 mt-0.5", item.icon)}></i>
                  <span className="me-auto max-lg:hidden">{item.name}</span>
                  {!!item.chip && (
                    <Chip variant="lightness" className="max-lg:!hidden">
                      {item.chip}
                    </Chip>
                  )}
                  {route === item.href && (
                    <i className="icon-left1 rotate-y-180 text-xs ms-2 max-lg:!hidden"></i>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            className={clsx(
              "flex items-center max-lg:justify-center shrink-0 capitalize hover:text-primary transition-all text-sm py-2.5 lg:px-3 rounded-lg bg-primary-light [&.active]:border [&.active]:border-primary/40",
              { active: route === "/panel/profile" },
            )}
            href="/panel/profile"
          >
            <i className={"icon-avatar text-sm me-2 mt-0.5"}></i>
            <span className="max-lg:hidden">profile</span>
            <i className="icon-left1 ms-auto rotate-y-180 text-xs max-lg:!hidden"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
