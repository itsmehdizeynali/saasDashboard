"use client";

import Card from "@/components/generic/card";
import Heading from "@/components/generic/heading";
import Text from "@/components/generic/text";
import clsx from "clsx";
import type { PanelNotificationType } from "../types";
import { getFormatDateSecondary } from "@/utils/format-date";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardReadNotificationService } from "@/services/dashboard";

export default function PanelNotificationsItem({
  className = "",
  item,
}: {
  className?: string;
  item: PanelNotificationType;
}) {
  const QueryClient = useQueryClient();

  const readNotificationMutation = useMutation({
    mutationFn: dashboardReadNotificationService,
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["notifications"] });
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
    },
  });

  const HandelReadNotification = () => {
    if (!item.isRead) {
      readNotificationMutation.mutate(item.id);
    }
  };
  return (
    <Card
      onClick={HandelReadNotification}
      className={clsx(
        "flex items-start max-lg:p-3",
        className,
        item.isRead ? "opacity-50" : "cursor-pointer",
      )}
    >
      <div className="grow me-4">
        <Heading variant="h4">{item.title}</Heading>
        <Text color="dim-lighter" size="xs">
          {item.message}
        </Text>
      </div>
      <div className="shrink-0 flex items-center mt-1">
        <Text color="dim-light" size="xs">
          {getFormatDateSecondary(item.createdAt)}
        </Text>
        <div
          className={clsx(
            "rounded-full w-2 h-2 ms-3",
            item.isRead ? "bg-success" : "bg-danger",
          )}
        ></div>
      </div>
    </Card>
  );
}
