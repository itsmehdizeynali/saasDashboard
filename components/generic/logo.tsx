import Image from "next/image";
import logo from "@/public/img/logo.png";
import clsx from "clsx";
import Link from "next/link";
import { LogoPropsType } from "./types";

export default function Logo({
  className = "",
  size = "base",
  hasText = false,
}: LogoPropsType) {
  const setSize = {
    sm: {
      width: 40,
      height: 40,
      textSize: "text-sm",
    },
    base: {
      width: 50,
      height: 50,
      textSize: "text-base",
    },
    lg: {
      width: 78,
      height: 78,
      textSize: "text-2xl",
    },
  };
  return (
    <Link href="/" className={clsx("w-fit flex items-center", className)}>
      <Image
        src={logo}
        alt="logo"
        width={setSize[size]["width"]}
        height={setSize[size]["height"]}
      />
      {hasText && (
        <span
          className={clsx(
            "uppercase text-primary ms-2",
            setSize[size]["textSize"],
          )}
        >
          exchange
        </span>
      )}
    </Link>
  );
}
