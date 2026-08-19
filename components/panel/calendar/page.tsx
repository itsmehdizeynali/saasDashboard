"use client";

import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Heading from "@/components/generic/heading";
import Card from "@/components/generic/card";
import type { PanelCalendarType } from "../types";
import PanelCalendarDetailsBox from "./detailsBox";

export default function PanelCalendarPage({
  data,
}: {
  data: PanelCalendarType[];
}) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedDateData, setSelectedDateData] = useState<PanelCalendarType[]>(
    [],
  );
  const [isShowDetails, setIsShowDetails] = useState(false);

  const formattedEvents = data.map((event) => ({
    id: event.id,
    title: event.title,
    start: event.startDate.split("T")[0],
    end: event.endDate.split("T")[0],
    backgroundColor: event.color,
    borderColor: event.color,
    extendedProps: { ...event },
  }));

  const handleSelectDay = ({ dateStr }: { dateStr: string }) => {
    const dayEvents = data.filter((event) => {
      const eventDate = event.startDate.split("T")[0];
      return eventDate === dateStr;
    });

    setSelectedDate(dateStr); // YYYY-MM-DD
    setSelectedDateData(dayEvents);
    setIsShowDetails(true);
  };

  const closeModalFn = () => {
    setIsShowDetails(false);
  };

  return (
    <div className="flex max-lg:flex-col -m-1">
      {isShowDetails && (
        <div className="backdrop z-40 lg:hidden" onClick={closeModalFn}></div>
      )}
      <div className="p-1 grow transition-all">
        <Card className="max-lg:p-3">
          <Heading className="lg:mb-6 mb-4">Your Activities Calendar</Heading>

          <div className="calendar-container text-sm">
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={formattedEvents}
              dateClick={handleSelectDay} // اکشن کلیک روی باکس روز
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth",
              }}
              editable={false}
              selectable={true}
              height="auto"
            />
          </div>
        </Card>
      </div>
      {isShowDetails && (
        <div className="p-1 shrink-0 max-lg:z-50 xl:w-[300px] w-[250px] h-auto max-lg:fixed max-lg:top-1/2 max-lg:right-1/2 max-lg:-translate-y-1/2 max-lg:translate-x-1/2 max-lg:max-h-screen max-lg:z-10">
          <PanelCalendarDetailsBox
            closeFn={closeModalFn}
            data={selectedDateData}
            selectedDate={selectedDate}
          />
        </div>
      )}
    </div>
  );
}
