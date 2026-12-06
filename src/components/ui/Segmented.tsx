"use client";

import { useId } from "react";

interface SegmentedProps<T extends string> {
  legend: string;
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  tone?: "light" | "dark";
}

/** A radio group styled as a pill switch (Parent / Student). Keyboard: arrow keys, via native radios. */
export function Segmented<T extends string>({ legend, name, options, value, onChange, tone = "light" }: SegmentedProps<T>) {
  const id = useId();
  const track = tone === "dark" ? "bg-white/10" : "bg-sky-100";
  const idle = tone === "dark" ? "text-white/80" : "text-ink-muted";
  return (
    <fieldset>
      <legend className="mb-2 text-[14px] font-semibold">{legend}</legend>
      <div className={`inline-grid grid-flow-col rounded-full p-1 ${track}`}>
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <label
              key={o.value}
              className={`relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-5 text-[15px] font-semibold transition-[background-color,color,box-shadow] duration-200 ease-ui has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-star-blue ${
                checked ? "bg-white text-navy-900 shadow-sm" : `${idle} hover:text-navy-900`
              } ${checked && tone === "dark" ? "!text-navy-900" : ""}`}
            >
              <input
                type="radio"
                name={name}
                id={`${id}-${o.value}`}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
