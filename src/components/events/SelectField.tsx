import { CaretDown, WarningCircle } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

interface SelectFieldProps extends Omit<ComponentProps<"select">, "className"> {
  id: string;
  label: string;
  options: readonly { value: string; label: string }[];
  placeholder?: string;
  error?: string;
  /** Visually smaller, for filter bars. */
  compact?: boolean;
}

/** Native select styled to match Field: visible label, 52px, icon + text errors. */
export function SelectField({ id, label, options, placeholder, error, compact, ...select }: SelectFieldProps) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[14px] font-semibold text-navy-900">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`w-full appearance-none rounded-sm border-[1.5px] bg-white pr-11 pl-4 text-[16px] text-navy-900 transition-[border-color,box-shadow] duration-200 ease-ui focus:border-star-blue focus:shadow-[0_0_0_3px_rgb(61_113_173/.25)] focus:outline-none ${
            compact ? "h-11" : "h-[52px]"
          } ${error ? "border-error" : "border-sky-200"}`}
          {...select}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <CaretDown aria-hidden size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink-muted" />
      </div>
      {error ? (
        <p id={`${id}-err`} className="flex items-center gap-1.5 text-[13.5px] font-medium text-error">
          <WarningCircle aria-hidden size={18} weight="fill" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
