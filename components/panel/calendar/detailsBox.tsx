"use client";

import Heading from "@/components/generic/heading";
import Card from "@/components/generic/card";
import type { PanelCalendarType } from "../types";
import WidgetCalendar from "@/components/widget/calendar";
import Text from "@/components/generic/text";
import Btn from "@/components/generic/btn";

export default function PanelCalendarDetailsBox({
  data,
  selectedDate,
  closeFn,
}: {
  data: PanelCalendarType[];
  selectedDate: string | null;
  closeFn: () => void;
}) {
  return (
    <Card className="h-full flex flex-col max-lg:h-screen">
      <Heading className="mb-4 flex items-center">
        {selectedDate}
        <Btn
          icon="icon-close-circle"
          onClick={closeFn}
          variant="text"
          size="lg"
          className="lg:hidden ms-auto"
        />
      </Heading>
      <div className="grow lg:h-100 overflow-y-auto custom-scroll">
        {data.length === 0 ? (
          <Text className="text-center" color="danger">
            You dont have activity
          </Text>
        ) : (
          data.map((item, index) => {
            return (
              <WidgetCalendar
                className="mb-2 last:mb-0"
                key={index}
                title={item.title}
                color={item.color}
                startDate={item.startDate}
                description={item.description}
              />
            );
          })
        )}
      </div>
    </Card>
  );
}
