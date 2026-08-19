"use client";

import { useQuery } from "@tanstack/react-query";
import PanelNotificationsItem from "./item";
import { dashboardNotificationsService } from "@/services/dashboard";
import type { PanelNotificationType } from "../types";
import Alert from "@/components/generic/alert";

export default function PanelNotificationsPage() {
  const { data: notifications } = useQuery({
    queryKey: ["notifications"],
    queryFn: dashboardNotificationsService,
  });

  return (
    <div>
      <Alert size="sm" className="mb-4">
        Tap on cards to mark them as read.
      </Alert>

      {!!notifications &&
        notifications.map((item: PanelNotificationType, index: string) => (
          <PanelNotificationsItem
            className="mb-2 last:mb-0"
            key={index}
            item={item}
          />
        ))}
    </div>
  );
}
