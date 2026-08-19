import clsx from "clsx";
import Btn from "../generic/btn";
import Card from "../generic/card";
import Heading from "../generic/heading";
import Text from "../generic/text";
import type { ChallengeProps } from "./types";
import Chip from "../generic/chip";
import formatNumber from "@/utils/format-number";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardBuyChallengeService } from "@/services/dashboard";
import toast from "react-hot-toast";

export default function WidgetChallenge({ item, className }: ChallengeProps) {
  const detailss = [
    {
      title: "price",
      text: `$${formatNumber(item?.price)}`,
    },
    {
      title: "status",
      text: (
        <Chip color={item.isActive ? "success" : "danger"}>
          {item.isActive ? "active" : "not active"}
        </Chip>
      ),
    },
    {
      title: "duration",
      text: item.duration,
    },
    {
      title: "reward",
      text: `$${formatNumber(item.reward)}`,
    },
    {
      title: "target",
      text: `$${formatNumber(item.target)}`,
    },
    {
      title: "description",
      text: item?.description,
    },
  ];

  const QueryClient = useQueryClient();
  const router = useRouter();

  const buyChallengeMutation = useMutation({
    mutationFn: dashboardBuyChallengeService,
    onSuccess: (data) => {
      QueryClient.invalidateQueries({ queryKey: ["panel_layout"] });
      router.push("/panel/challenges");
    },
    onError: () => {
      toast.error("an issue occurred while making the purchase");
    },
  });

  const buyFn = () => {
    buyChallengeMutation.mutate(item);
  };

  return (
    <Card
      hasHover
      color="neutral"
      className={clsx(
        "overflow-hidden flex flex-col h-full relative pt-10",
        className,
      )}
    >
      <svg
        className="!w-full absolute top-0 start-0"
        width="213"
        height="104"
        viewBox="0 0 213 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_f_10751_43155)">
          <path
            d="M107 -382L113.208 -237.781L139.427 -379.732L125.504 -236.053L171.224 -372.974L137.439 -232.631L201.77 -361.856L148.782 -227.581L230.471 -346.595L159.312 -221.001L256.77 -327.488L168.823 -213.02L280.153 -304.907L177.131 -203.793L300.166 -279.292L184.075 -193.499L316.419 -251.14L189.518 -182.339L328.596 -221.001L193.354 -170.531L336.46 -189.46L195.511 -158.303L339.858 -157.132L195.944 -145.894L338.724 -124.645L194.646 -133.546L333.079 -92.6322L191.642 -121.498L323.034 -61.7167L186.991 -109.986L308.784 -32.5L180.783 -99.2329L290.607 -5.55087L173.138 -89.4487L268.855 18.6062L164.207 -80.8235L243.954 39.501L154.162 -73.5253L216.387 56.7268L143.199 -67.6962L186.691 69.9484L131.531 -63.4496L155.443 78.9084L119.386 -60.868L123.253 83.4324L107 -60.0019L90.7467 83.4324L94.6139 -60.868L58.5566 78.9084L82.4688 -63.4496L27.3093 69.9484L70.8012 -67.6962L-2.38687 56.7268L59.8382 -73.5253L-29.954 39.501L49.7931 -80.8235L-54.8554 18.6062L40.8615 -89.4487L-76.6065 -5.55087L33.2173 -99.2329L-94.7839 -32.5L27.009 -109.986L-109.034 -61.7167L22.3578 -121.498L-119.079 -92.6322L19.354 -133.546L-124.724 -124.645L18.0561 -145.894L-125.858 -157.132L18.4895 -158.303L-122.46 -189.46L20.6455 -170.531L-114.596 -221.001L24.4824 -182.339L-102.419 -251.14L29.9254 -193.499L-86.1658 -279.292L36.8686 -203.793L-66.1527 -304.907L45.1767 -213.02L-42.7695 -327.488L54.6882 -221.001L-16.4712 -346.595L65.2179 -227.581L12.2304 -361.856L76.5609 -232.631L42.7765 -372.974L88.4963 -236.053L74.5727 -379.732L100.792 -237.781L107 -382Z"
            fill="white"
            fillOpacity="0.5"
          ></path>
        </g>
        <defs>
          <filter
            id="filter0_f_10751_43155"
            x="-145.858"
            y="-402"
            width="505.717"
            height="505.432"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            ></feBlend>
            <feGaussianBlur
              stdDeviation="10"
              result="effect1_foregroundBlur_10751_43155"
            ></feGaussianBlur>
          </filter>
        </defs>
      </svg>
      <div className="text-center border-b border-b-neutral-light pb-4 mb-6">
        <Heading variant="h1" className="mb-2">
          {item.title}
        </Heading>
        <Chip className="!text-base mx-auto">(${item.price})</Chip>
      </div>
      <div className="grow flex flex-col">
        <ul className="mb-6 grow">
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
        <Btn size="sm" loading={buyChallengeMutation.isPending} as={"div"} onClick={buyFn} className="w-full">
          BUY NOW
        </Btn>
      </div>
    </Card>
  );
}
