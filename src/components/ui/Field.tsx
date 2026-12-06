import { WarningCircle } from "@phosphor-icons/react/ssr";
import type { ComponentProps } from "react";

interface FieldProps extends Omit<ComponentProps<"input">, "className"> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  tone?: "light" | "dark";
}

/** Labelled text field. Label always visible; errors use icon + text, never color alone. */
export function Field({ id, label, hint, error, tone = "light", ...input }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const dark = tone === "dark";
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={`text-[14px] font-semibold ${dark ? "text-white" : "text-navy-900"}`}>
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className={`text-[13px] ${dark ? "text-sky-100/80" : "text-ink-muted"}`}>
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-[52px] w-full rounded-sm border-[1.5px] bg-white px-4 text-[16px] text-navy-900 transition-[border-color,box-shadow] duration-200 ease-ui placeholder:text-ink-muted/70 focus:border-star-blue focus:shadow-[0_0_0_3px_rgb(61_113_173/.25)] focus:outline-none ${
          error ? "border-error" : "border-sky-200"
        }`}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className={`flex items-center gap-1.5 text-[13.5px] font-medium ${dark ? "text-[#FFB4AB]" : "text-error"}`}>
          <WarningCircle aria-hidden size={18} weight="fill" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
