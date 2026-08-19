import getFormatDate from "@/utils/format-date";
import Card from "../generic/card";
import Text from "../generic/text";
import Chip from "../generic/chip";
import clsx from "clsx";

export default function WidgetCalendar({
  className,
  title,
  startDate,
  description,
  color,
}: {
  className: string;
  title: string;
  startDate: string;
  description: string;
  color: string;
}) {
  return (
    <Card
      className={clsx("border border-r-4 !p-3", className)}
      style={{ borderColor: color }}
    >
      <div className="flex justify-between items-start mb-1">
        <Text size="sm">{title}</Text>
        <Chip color="warning" className="ms-1 shrink-0">
          {getFormatDate(startDate)}
        </Chip>
      </div>
      <Text size="xs" color="dim-lighter">
        {description}
      </Text>
    </Card>
  );
}
