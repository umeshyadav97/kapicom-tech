import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, Ref } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondaryDark"
  | "text"
  | "icon"
  | "iconLight"
  | "accordion";
type ButtonSize = "default" | "small";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "size"> & {
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onLinkClick?: MouseEventHandler<HTMLAnchorElement>;
  buttonRef?: Ref<HTMLButtonElement>;
};

const variants: Record<ButtonVariant, string> = {
  primary: "gap-3 rounded-full bg-[#248C80] font-extrabold text-white hover:bg-[#2FA496] active:bg-[#1D756C]",
  secondary: "gap-3 rounded-full border border-teal/35 bg-transparent font-extrabold text-teal hover:bg-teal/5",
  secondaryDark: "gap-3 rounded-full border border-white/60 bg-white/5 font-extrabold text-white hover:bg-white/15",
  text: "gap-2 rounded-none px-0 py-0 text-sm font-extrabold text-teal hover:text-deep",
  icon: "h-10 w-10 justify-center rounded-full border border-white/30 p-0 text-white hover:bg-white/10",
  iconLight:
    "h-10 w-10 justify-center rounded-full border border-deep/30 p-0 text-deep hover:bg-deep/5",
  accordion: "w-full justify-between gap-6 rounded-none border-b border-line bg-transparent px-0 py-6 text-left text-base font-bold text-ink hover:text-teal",
};

export function Button({
  href,
  variant = "primary",
  size = "default",
  className = "",
  type = "button",
  onLinkClick,
  buttonRef,
  children,
  ...buttonProps
}: ButtonProps) {
  const sizeClass =
    variant === "icon" || variant === "iconLight"
      ? "h-10 w-10 min-h-10 p-0"
      : size === "small"
        ? "min-h-10 px-4 py-2 text-xs"
        : variant === "text" || variant === "accordion"
          ? ""
          : "min-h-12 px-6 py-3 text-sm";
  const classes = [
    "inline-flex items-center transition-[color,background-color,border-color,box-shadow,transform] duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    sizeClass,
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onLinkClick}>
        {children}
      </Link>
    );
  }

  return (
    <button ref={buttonRef} type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
