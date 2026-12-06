"use client";

import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import type { ComponentProps, ReactNode } from "react";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Errors = Record<string, string | undefined>;

export type SubmitState = { kind: "idle" } | { kind: "sending" } | { kind: "done"; name: string };

/** Pretend network call. BACKEND-LATER: replace with a server action. */
export const mockSend = () => new Promise((r) => setTimeout(r, 700));

interface TextAreaProps extends Omit<ComponentProps<"textarea">, "className"> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

/** Multi-line twin of ui/Field: visible label, icon + text errors. */
export function TextArea({ id, label, hint, error, ...rest }: TextAreaProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[14px] font-semibold text-navy-900">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-[13px] text-ink-muted">
          {hint}
        </p>
      ) : null}
      <textarea
        id={id}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full rounded-sm border-[1.5px] bg-white px-4 py-3 text-[16px] text-navy-900 transition-[border-color,box-shadow] duration-200 ease-ui focus:border-star-blue focus:shadow-[0_0_0_3px_rgb(61_113_173/.25)] focus:outline-none ${
          error ? "border-error" : "border-sky-200"
        }`}
        {...rest}
      />
      {error ? (
        <p id={`${id}-err`} className="flex items-center gap-1.5 text-[13.5px] font-medium text-error">
          <WarningCircle aria-hidden size={18} weight="fill" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface ChoiceProps {
  legend: string;
  name: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}

/** Radio cards for 3+ options (Segmented is for two or three short ones). */
export function ChoiceGroup({ legend, name, options, value, onChange, error }: ChoiceProps) {
  return (
    <fieldset aria-describedby={error ? `${name}-err` : undefined}>
      <legend className="mb-2 text-[14px] font-semibold text-navy-900">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <label
              key={o.value}
              className={`flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] px-4 text-[15px] font-semibold transition-[background-color,border-color,color] duration-200 ease-ui has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-star-blue ${
                checked ? "border-navy-900 bg-navy-900 text-white" : "border-sky-200 bg-white text-navy-900 hover:border-star-blue"
              }`}
            >
              <input type="radio" name={name} value={o.value} checked={checked} onChange={() => onChange(o.value)} className="sr-only" />
              {o.label}
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={`${name}-err`} className="mt-2 flex items-center gap-1.5 text-[13.5px] font-medium text-error">
          <WarningCircle aria-hidden size={18} weight="fill" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export function Confirmation({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="flex gap-4 rounded-lg bg-green-50 p-6 text-navy-900">
      <CheckCircle aria-hidden size={30} weight="fill" className="shrink-0 text-green-700" />
      <div>
        <p className="h4">{title}</p>
        <div className="mt-1 text-[15.5px]">{children}</div>
      </div>
    </div>
  );
}

/** Moves focus to the first invalid field after a failed submit. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
}
