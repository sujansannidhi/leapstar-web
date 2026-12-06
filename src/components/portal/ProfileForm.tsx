"use client";

import { Camera } from "@phosphor-icons/react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { bannerPresets, interestOptions } from "@/data/portal";
import { updateStudent, type Student } from "@/lib/portal";

/** Shrink a chosen image and return it as a data URL. BACKEND-LATER: upload the file instead. */
export function readImage(f: File | undefined, w: number, h: number, done: (url: string) => void) {
  if (!f || !f.type.startsWith("image/")) return;
  const img = new window.Image();
  const url = URL.createObjectURL(f);
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const scale = Math.max(w / img.width, h / img.height);
    const sw = w / scale;
    const sh = h / scale;
    c.getContext("2d")?.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
    done(c.toDataURL("image/jpeg", 0.82));
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export function bannerStyle(banner: string): React.CSSProperties {
  const preset = bannerPresets.find((b) => b.id === banner);
  return preset ? { backgroundColor: preset.css } : { backgroundImage: `url(${banner})`, backgroundSize: "cover", backgroundPosition: "center" };
}

export function initialsOf(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

/**
 * Every profile field in one form: photo, banner, name, grade, school, phone,
 * bio, interests and the three privacy choices. Used for first-time set-up and
 * for "Edit my profile" on the dashboard.
 */
export function ProfileForm({ student, submitLabel, onDone, onCancel }: { student: Student; submitLabel: string; onDone: () => void; onCancel?: () => void }) {
  const photoInput = useRef<HTMLInputElement>(null);
  const bannerInput = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const err: Record<string, string> = {};
    if (!v("name")) err.name = "Enter your name";
    if (!v("grade")) err.grade = "Enter your grade";
    if (!v("school")) err.school = "Enter your school";
    if (v("phone").replace(/\D/g, "").length < 10) err.phone = "Enter a 10-digit phone number";
    setErrors(err);
    if (Object.keys(err).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${Object.keys(err)[0]}"]`)?.focus());
      return;
    }
    updateStudent({
      name: v("name"),
      phone: v("phone"),
      grade: v("grade"),
      school: v("school"),
      bio: v("bio").slice(0, 280),
      interests: fd.getAll("interests").map(String),
      socialMediaConsent: fd.get("consent") === "on",
      showToClassmates: fd.get("classmates") === "on",
      directoryVisible: fd.get("directory") === "on",
      onboarded: true,
    });
    onDone();
  }

  return (
    <form noValidate onSubmit={save} className="grid gap-6">
      {/* Banner and photo */}
      <div>
        <div className="relative h-28 rounded-md" style={bannerStyle(student.banner)}>
          <div className="absolute -bottom-9 left-5">
            {student.photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- a photo chosen on this device
              <img src={student.photo} alt="" className="size-20 rounded-full border-4 border-white object-cover" />
            ) : (
              <span aria-hidden className="flex size-20 items-center justify-center rounded-full border-4 border-white bg-sky-100 font-display text-[30px] font-semibold text-star-blue">
                {initialsOf(student.name)}
              </span>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button type="button" size="sm" variant="quiet" onClick={() => photoInput.current?.click()} icon={<Camera aria-hidden size={16} weight="fill" />}>
            {student.photo ? "Change photo" : "Add a photo"}
          </Button>
          <input ref={photoInput} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => readImage(e.target.files?.[0], 320, 320, (photo) => updateStudent({ photo }))} />
          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="sr-only">Banner</legend>
            <span aria-hidden className="text-[14px] font-semibold">
              Banner
            </span>
            {bannerPresets.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-label={`${b.name} banner`}
                aria-pressed={student.banner === b.id}
                onClick={() => updateStudent({ banner: b.id })}
                className={`size-9 rounded-full border-2 ${student.banner === b.id ? "border-navy-900 ring-2 ring-white ring-inset" : "border-sky-200"}`}
                style={{ backgroundColor: b.css }}
              />
            ))}
            <button type="button" onClick={() => bannerInput.current?.click()} className="min-h-9 rounded-full border-[1.5px] border-sky-200 px-3 text-[14px] font-semibold text-blue-700">
              Upload image
            </button>
            <input ref={bannerInput} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => readImage(e.target.files?.[0], 900, 300, (banner) => updateStudent({ banner }))} />
          </fieldset>
        </div>
      </div>

      <Field id="pf-name" name="name" label="Full name" defaultValue={student.name} autoComplete="name" error={errors.name} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="pf-grade" name="grade" label="Grade" hint="3 to 12, or College" defaultValue={student.grade} error={errors.grade} required />
        <Field id="pf-school" name="school" label="School" defaultValue={student.school} autoComplete="organization" error={errors.school} required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="pf-phone" name="phone" label="Student's phone number" type="tel" inputMode="tel" defaultValue={student.phone} autoComplete="tel" error={errors.phone} required />
        <Field id="pf-email" name="email" label="Email" defaultValue={student.email} readOnly hint={student.provider === "google" ? "From your Google account." : "The email you signed up with."} />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="pf-bio" className="text-[14px] font-semibold">
          Short bio
        </label>
        <p id="pf-bio-hint" className="text-[13px] text-ink-muted">
          What you are into and what you want to learn. Up to 280 characters.
        </p>
        <textarea id="pf-bio" name="bio" rows={3} maxLength={280} aria-describedby="pf-bio-hint" defaultValue={student.bio} className="w-full rounded-sm border-[1.5px] border-sky-200 bg-white px-4 py-3 text-[16px] focus:border-star-blue focus:shadow-[0_0_0_3px_rgb(61_113_173/.25)] focus:outline-none" />
      </div>
      <fieldset>
        <legend className="text-[14px] font-semibold">I&rsquo;m interested in</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {interestOptions.map((o) => (
            <label key={o} className="cursor-pointer">
              <input type="checkbox" name="interests" value={o} defaultChecked={student.interests.includes(o)} className="peer sr-only" />
              <span className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-sky-200 px-3.5 text-[14.5px] font-medium peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-star-blue">
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-4 rounded-md bg-sky-50 p-5">
        <legend className="sr-only">Privacy choices</legend>
        <p className="text-[14px] font-semibold">Your choices. All three are optional and start switched off.</p>
        <label className="flex items-start gap-3 text-[15px]">
          <input type="checkbox" name="directory" defaultChecked={student.directoryVisible} className="mt-1 size-5 shrink-0 accent-blue-600" />
          <span>
            Show me in the Students directory.
            <span className="mt-0.5 block text-[13.5px] text-ink-muted">Other signed-in Leapstar students can see your name, photo, grade, school, bio and interests, and ask to connect. Your email and phone are never shown.</span>
          </span>
        </label>
        <label className="flex items-start gap-3 text-[15px]">
          <input type="checkbox" name="classmates" defaultChecked={student.showToClassmates} className="mt-1 size-5 shrink-0 accent-blue-600" />
          <span>Show my first name to students who were at the same session.</span>
        </label>
        <label className="flex items-start gap-3 text-[15px]">
          <input type="checkbox" name="consent" defaultChecked={student.socialMediaConsent} className="mt-1 size-5 shrink-0 accent-blue-600" />
          <span>
            I agree to Leapstar featuring me on social media and the website.
            <span className="mt-0.5 block text-[13.5px] text-ink-muted">If the student is under 18, a parent or guardian should make these choices.</span>
          </span>
        </label>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">{submitLabel}</Button>
        {onCancel ? (
          <Button type="button" variant="quiet" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
