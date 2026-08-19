import clsx from "clsx";
import Card from "../generic/card";
import Chip from "../generic/chip";
import Heading from "../generic/heading";
import type { ChallengePurchasedType } from "./type";
import Text from "../generic/text";
import Link from "next/link";
import { getFormatDateSecondary } from "@/utils/format-date";

export default function ChallengeStat({
  item,
}: {
  item: ChallengePurchasedType;
}) {
  const isActive = item.status === "ACTIVE";
  return (
    <Card
      as={Link}
      href={`/panel/challenges/${item.challengeId}`}
      color="neutral"
      className="h-full max-sm:p-3"
    >
      <div className="flex items-center mb-4">
        <Heading className="me-auto">{item.challenge.title}</Heading>
        <Chip color={isActive ? "success" : "danger"}>{item.status}</Chip>
      </div>
      <div
        className={clsx(
          "mb-4 overflow-hidden rounded-lg h-12 relative text-base text-dim-dark flex items-center px-4",
          isActive ? "bg-success-light" : "bg-danger-light",
        )}
      >
        <div
          style={{ width: `${item.progress}%` }}
          className={clsx(
            "absolute top-0 start-0 h-full rounded-lg",
            isActive ? "bg-success" : "bg-danger",
          )}
        ></div>
        <span className="relative z-10">progress: {item.progress}%</span>
      </div>
      <div className="flex items-center flex-wrap justify-between -m-1">
        <Text color="dim-lighter" size="xs" className="flex items-center p-1">
          end at:{" "}
          <Text color="danger" size="xs" className="ms-1">
            {getFormatDateSecondary(item.endDate)}
          </Text>
        </Text>
        <Text color="dim-lighter" size="xs" className="flex items-center p-1">
          Paid:
          <span
            className={clsx("mx-1", isActive ? "text-success" : "text-danger")}
          >
            ${item.totalPaid}
          </span>
          /{item.challenge.target}
        </Text>
      </div>
    </Card>
  );
}
