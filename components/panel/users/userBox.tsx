import Link from "next/link";
import type { PanelUserType } from "../types";
import Image from "next/image";

export default function PanelUsersUserBox({ name, avatar, id }: PanelUserType) {
  return (
    <div className="sm:w-1/3 w-1/2 lg:p-2 p-1">
      <Link
        href={`/panel/users/${id}`}
        className="hover:translate-y-1 transition-all cursor-pointer block group text-center text-sm bg-neutral transition-all hover:bg-neutral-dark rounded-xl py-4 px-6"
      >
        <div className="flex items-center mx-auto text-white relative transition-all justify-center lg:w-16 w-14 lg:h-16 h-14 rounded-full bg-neutral-light mb-2">
          {avatar ? (
            <Image src={avatar} fill alt="avatar" />
          ) : (
            <i className="icon-avatar lg:text-3xl text-xl"></i>
          )}
        </div>
        <span className="line-clamp-1 text-nowrap">{name}</span>
      </Link>
    </div>
  );
}
