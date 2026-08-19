import clsx from "clsx";
import { CardPropsType } from "./types";
import type { ElementType } from "react";

export default function Card<T extends ElementType>({
  children,
  as: Component = "div",
  color = "neutral-dark",
  href,
  className = "",
  hasBorder = true,
  hasHover = false,
  ...props
}: CardPropsType<T>) {
  const colors = {
    transparent: `bg-transparent border-none text-white ${hasHover && "hover:border-primary/60"}`,
    primary: `bg-primary-light border-primary-dark text-white ${hasHover && "hover:border-primary/60"}`,
    info: `bg-info-light border-info-dark text-info ${hasHover && "hover:border-primary/60"}`,
    success: `bg-success-light border-success-dark text-success ${hasHover && "hover:border-primary/60"}`,
    danger: `bg-danger-light border-danger-dark text-danger ${hasHover && "hover:border-primary/60"}`,
    warning: `bg-warning-light border-warning-dark text-warning ${hasHover && "hover:border-primary/60"}`,
    "neutral-dark": `bg-neutral-dark border-neutral-light text-white ${hasHover && "hover:border-primary/60"}`,
    neutral: `bg-neutral border-neutral-light text-white ${hasHover && "hover:border-primary/60"}`,
  };
  const baseClasses = "transition-all block rounded-xl text-sm p-4";
  return (
    <Component
      {...props}
      href={href?.length && href}
      className={clsx(
        baseClasses,
        colors[color],
        { border: hasBorder },
        className,
      )}
    >
      {children}
    </Component>
  );
}
