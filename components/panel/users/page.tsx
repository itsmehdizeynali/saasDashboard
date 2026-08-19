"use client";

import { useQuery } from "@tanstack/react-query";
import PanelUsersUserBox from "./userBox";
import { dashboardUsersService } from "@/services/dashboard";
import Loading from "@/components/generic/loading";

export default function PanelUsersPage() {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users_list"],
    queryFn: dashboardUsersService,
  });

  if (isLoading) {
    return <Loading />;
  }
  return (
    <div className="flex flex-wrap lg:-m-2 -m-1">
      {!!users &&
        users.map(
          (
            user: { name: string; id: string; avatar: null | string },
            index: number,
          ) => (
            <PanelUsersUserBox
              key={index}
              name={user.name}
              id={user.id}
              avatar={user.avatar}
            />
          ),
        )}
    </div>
  );
}
