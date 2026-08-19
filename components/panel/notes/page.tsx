"use client";

import { dashboardNotesService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import type { PanelNoteType } from "../types";
import PanelNotesNote from "./note";
import Card from "@/components/generic/card";

export default function PanelNotesPage() {
  const { data: notes } = useQuery({
    queryKey: ["notes"],
    queryFn: dashboardNotesService,
  });
  return (
    <div className="lg:-m-2 -m-1 flex flex-wrap">
      {!!notes &&
        notes.map((item: PanelNoteType, index: string) => (
          <PanelNotesNote
            key={index}
            note={item}
            wrapClasses="xl:w-1/4 md:w-1/3 w-1/2 lg:p-2 p-1 max-sm:grow max-sm:min-w-[200px]"
          />
        ))}
      <div className="xl:w-1/4 md:w-1/3 w-1/2 lg:p-2 p-1">
        <Card
          as={Link}
          className="h-full min-h-40 flex items-center justify-center hover:text-primary hover:bg-primary/10 transition-all"
          hasBorder={false}
          href="/panel/notes/add"
        >
          <i className="icon-add-circle text-3xl"></i>
        </Card>
      </div>
    </div>
  );
}
