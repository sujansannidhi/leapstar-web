import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "on-dark" | "quiet";

const base =
  "group/btn relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-md font-sans text-[16px] font-semibold leading-none select-none " +
  "transition-[color,background-color,border-color,transform] duration-200 ease-ui active:scale-[.97] active:duration-100 " +
  "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-ui hover:before:scale-x-100 " +
  "disabled:pointer-events-none disabled:bg-sky-200 disabled:text-ink-muted";

const sizes = { md: "min-h-12 px-6 md:min-h-[52px]", sm: "min-h-11 px-5" } as const;

const variants: Record<Variant, string> = {
  primary: "bg-blue-600 text-white before:bg-blue-700 active:bg-blue-700",
  secondary: "border-[1.5px] border-navy-900 bg-white text-navy-900 before:bg-navy-900 hover:text-white",
  "on-dark": "on-dark bg-white text-navy-900 before:bg-sky-100",
  quiet: "bg-sky-100 text-navy-900 before:bg-sky-200",
};

interface Common {
  variant?: Variant;
  full?: boolean;
  size?: keyof typeof sizes;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function buttonClass(variant: Variant = "primary", full = false, extra = "", size: keyof typeof sizes = "md") {
  return `${base} ${sizes[size]} ${variants[variant]} ${full ? "w-full" : ""} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  full,
  size,
  icon,
  children,
  className = "",
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={buttonClass(variant, full, className, size)} {...rest}>
      <span>{children}</span>
      {icon}
    </Link>
  );
}

export function Button({
  variant = "primary",
  full,
  size,
  icon,
  children,
  className = "",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClass(variant, full, className, size)} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
