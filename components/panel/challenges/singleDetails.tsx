import Card from "@/components/generic/card";
import Chip from "@/components/generic/chip";
import Heading from "@/components/generic/heading";
import Text from "@/components/generic/text";
import type { ChallengePurchasedType } from "@/components/stats/type";
import { getFormatDateSecondary } from "@/utils/format-date";
import formatNumber from "@/utils/format-number";
import clsx from "clsx";
import PanelChallangesPaymentForm from "./paymentForm";

export default function PanelChallengesSingleDetails({
  item,
}: {
  item: ChallengePurchasedType;
}) {
  const detailss = [
    {
      title: "price",
      text: `$${formatNumber(item.challenge.price)}`,
    },
    {
      title: "duration",
      text: item.challenge.duration,
    },
    {
      title: "reward",
      text: `$${formatNumber(item.challenge.reward)}`,
    },
    {
      title: "target",
      text: `$${formatNumber(item.challenge.target)}`,
    },
    {
      title: "description",
      text: item.challenge?.description,
    },
  ];

  const isActive = item?.status === "ACTIVE";
  return (
    <div>
      <Card className="mb-4">
        <div className="flex items-center mb-4">
          <Heading className="me-auto">{item?.challenge.title}</Heading>
          <Chip color={isActive ? "success" : "danger"}>{item?.status}</Chip>
        </div>
        <div
          className={clsx(
            "mb-4 overflow-hidden rounded-lg h-12 relative text-base text-dim-dark flex items-center px-4",
            isActive ? "bg-success-light" : "bg-danger-light",
          )}
        >
          <div
            style={{ width: `${item?.progress}%` }}
            className={clsx(
              "absolute top-0 start-0 h-full rounded-lg",
              isActive ? "bg-success" : "bg-danger",
            )}
          ></div>
          <span className="relative z-10">progress: {item?.progress}%</span>
        </div>
        <div className="flex items-center flex-wrap justify-between -m-1 mb-3">
          <Text color="dim-lighter" size="xs" className="flex items-center p-1">
            end at:{" "}
            <Text color="danger" size="xs" className="ms-1">
              {getFormatDateSecondary(item.endDate)}
            </Text>
          </Text>
          <Text color="dim-lighter" size="xs" className="flex items-center p-1">
            Paid:
            <span
              className={clsx(
                "mx-1",
                isActive ? "text-success" : "text-danger",
              )}
            >
              ${item.totalPaid}
            </span>
            /{item.challenge.target}
          </Text>
        </div>
        <ul>
          {detailss.map((item, index) => (
            <Text
              key={index}
              as="li"
              className="flex items-start mb-2.5 last:mb-0"
            >
              <div className="me-auto text-sm text-dim-light capitalize">
                {item.title}
              </div>
              <span className="grow self-center h-[1px] mx-2 bg-neutral-light/30"></span>
              <div className="max-w-1/2">{item.text}</div>
            </Text>
          ))}
        </ul>
      </Card>
      {isActive&&
      <PanelChallangesPaymentForm id={item.id} />
      }
    </div>
  );
}
