import Heading from "@/components/generic/heading";
import clsx from "clsx";
import { PanelHeaderSectionPropsType } from "./types";

export default function PanelHeaderSection({
  children,
  className = "",
  endSide,
  border = true,
  shape = true,
  size = "h1",
  ...props
}: PanelHeaderSectionPropsType) {
  return (
    <div
      className={clsx(
        "flex items-center ",
        { "pb-2 border-b border-b-neutral-light": border },
        className,
      )}
      {...props}
    >
      {shape && <div className="w-0.5 h-9 bg-primary me-3.5"></div>}
      <Heading variant={size} className="me-4">
        {children}
      </Heading>
      {endSide}
    </div>
  );
}
