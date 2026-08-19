import clsx from "clsx";
import type { PanelNoteType } from "../types";
import Link from "next/link";
import Card from "@/components/generic/card";
import Heading from "@/components/generic/heading";
import Text from "@/components/generic/text";
import Btn from "@/components/generic/btn";
import { getFormatDateSecondary } from "@/utils/format-date";

export default function PanelNotesNote({
  note,
  className = "",
  wrapClasses = "",
}: {
  note: PanelNoteType;
  className?: string;
  wrapClasses?: string;
}) {
  return (
    <div className={wrapClasses}>
      <Card
        color="neutral"
        hasBorder={false}
        className={clsx("!p-0", className)}
      >
        <Heading
          color="white"
          className="hide-scrollbar mb-2 p-4 pb-1 text-nowrap overflow-x-auto"
        >
          {note?.title}
        </Heading>
        <Text
          className="px-4 pb-3 lg:h-40 h-32 overflow-y-auto hide-scrollbar font-medium wrap-break-word"
          size="sm"
        >
          {note.content}
        </Text>
        <div className="flex items-center px-4 py-3 border-t border-t-neutral-light">
          <Text size="sm" className="me-auto">
            {getFormatDateSecondary(note.createdAt)}
          </Text>
          <Btn
            as={Link}
            href={`/panel/notes/edit?id=${note.id}`}
            icon="icon-edit11"
            size="xs"
            square
            rounded
          />
        </div>
      </Card>
    </div>
  );
}
