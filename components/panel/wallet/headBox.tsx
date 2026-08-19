import Btn from "@/components/generic/btn";
import Card from "@/components/generic/card";
import Text from "@/components/generic/text";
import formatNumber from "@/utils/format-number";
import clsx from "clsx";
import Link from "next/link";

export default function PanelWalletHeadBox({
  className = "",
  balance,
}: {
  className?: string;
  balance: number;
}) {
  return (
    <Card color="neutral" className={clsx(className, "max-lg:p-3")}>
      <Text size="xs" className="mb-1">
        Main Balance
      </Text>
      <div className="flex items-center flex-wrap -m-2">
        <div className="text-white lg:text-3xl text-2xl font-bold p-2">
          {balance || balance === 0 ? `${formatNumber(balance)} $` : "--"}
        </div>
        <div className="flex items-center ms-auto max-sm:grow p-2">
          <Btn
            as={Link}
            href="/panel/wallet/charge"
            icon="icon-add-circle"
            size="sm"
            className="grow me-2"
          >
            Charge
          </Btn>
          <Btn
            as={Link}
            href="/panel/wallet/withdraw"
            size="sm"
            color="danger"
            variant="outline-lightness"
            className="grow "
          >
            Withdraw
          </Btn>
        </div>
      </div>
    </Card>
  );
}
