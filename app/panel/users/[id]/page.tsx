"use client";

import PanelUsersUser from "@/components/panel/users/user";
import { dashboardUserService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function User() {
  const { id }: { id: string } = useParams();

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => dashboardUserService(id),
  });

  return <PanelUsersUser user={user}/>;
}
