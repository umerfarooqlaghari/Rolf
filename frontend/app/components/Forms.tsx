"use client";

import { useState, type FormEvent } from "react";
import { contact, eventTypes } from "../content";

// There is no backend yet: both forms open the visitor's email app with the
// message filled in, addressed to contact.email. Swap in an API route or a
// form service (Formspree, Resend, etc.) when one is chosen.

function openMail(subject: string, body: string) {
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const field =
  "min-h-[52px] rounded-xl border border-paper/20 bg-field px-4 text-base font-normal normal-case tracking-normal text-paper";
const label = "flex flex-col gap-2 text-xs font-bold uppercase tracking-[0.16em] text-dim";

export function BookingForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    openMail(
      `Booking request — ${get("type")} ${get("date")}`.trim(),
      [
        `Name: ${get("name")}`,
        `Email: ${get("email")}`,
        `Event type: ${get("type")}`,
        `Date: ${get("date")}`,
        `Venue & city: ${get("venue")}`,
        "",
        get("details"),
      ].join("\n"),
    );
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 flex-[1_1_560px] grid-cols-1 gap-5 rounded-[22px] bg-ink p-5 text-paper sm:grid-cols-2 sm:p-11 md:rounded-[28px]">
      <label className={label}>
        Name
        <input name="name" type="text" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Event type
        <select name="type" className={field}>
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Date
        <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Venue &amp; city
        <input name="venue" type="text" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Tell us about the night
        <textarea name="details" rows={4} className={`${field} resize-y py-3.5`} />
      </label>
      <button
        type="submit"
        className="min-h-[60px] cursor-pointer rounded-full bg-coral text-base font-bold text-ink transition-colors hover:bg-coral-soft sm:col-span-2"
      >
        Request this date
      </button>
      {opened && (
        <p role="status" className="text-sm text-mist sm:col-span-2">
          Your email app should now be open with the request filled in — just press send.
        </p>
      )}
    </form>
  );
}

export function NotifyForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    openMail("Notify me about original releases", `Please let me know when the originals are out.\n\n${email}`);
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-10 flex max-w-[560px] flex-wrap justify-center gap-3">
      <label htmlFor="notify-email" className="sr-only">
        Email address
      </label>
      <input
        id="notify-email"
        name="email"
        type="email"
        required
        placeholder="you@email.com"
        className="min-h-14 flex-[1_1_280px] rounded-full border border-paper/25 bg-panel px-6 text-base text-paper placeholder:text-faint"
      />
      <button type="submit" className="min-h-14 cursor-pointer rounded-full bg-paper px-8 text-[15px] font-bold text-ink transition-colors hover:bg-white">
        Notify me
      </button>
    </form>
  );
}
