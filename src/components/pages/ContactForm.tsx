"use client";

import Image from "next/image";
import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/contact-us/actions";

const fields = [
  { name: "name", label: "Name", type: "text", icon: "person", autoComplete: "name", required: true },
  { name: "email", label: "Email Address", type: "email", icon: "mail", autoComplete: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", icon: "phone", autoComplete: "tel", required: false },
] as const;

const iconBox = "grid size-[52px] shrink-0 place-items-center rounded-lg border border-line bg-white";
const inputCls =
  "h-[52px] w-full rounded-lg border border-line bg-white px-5 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContactMessage, { status: "idle" });

  if (state.status === "sent") {
    return (
      <p role="status" className="mt-8 rounded-lg bg-surface p-6 text-[16px] font-semibold text-ink-2">
        Thank you! Your message has been sent. Our team will get back to you as soon as possible.
      </p>
    );
  }

  return (
    <form action={action} noValidate className="mt-7 space-y-4">
      {/* Honeypot: hidden from people, filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f) => (
        <div key={f.name}>
          <div className="flex gap-3">
            <span className={iconBox} aria-hidden="true">
              <Image src={`/images/icons/pages/${f.icon}.webp`} alt="" width={26} height={26} className="size-[26px] object-contain" />
            </span>
            <label className="sr-only" htmlFor={`cf-${f.name}`}>
              {f.label}
            </label>
            <input
              id={`cf-${f.name}`}
              name={f.name}
              type={f.type}
              placeholder={f.label}
              autoComplete={f.autoComplete}
              required={f.required}
              aria-invalid={!!state.errors?.[f.name]}
              aria-describedby={state.errors?.[f.name] ? `cf-${f.name}-err` : undefined}
              className={inputCls}
            />
          </div>
          {state.errors?.[f.name] && (
            <p id={`cf-${f.name}-err`} className="ml-16 mt-1 text-[13px] text-red-700">
              {state.errors[f.name]}
            </p>
          )}
        </div>
      ))}

      <div>
        <div className="flex rounded-lg border border-line bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/40">
          <span className="grid w-[52px] shrink-0 place-items-center" aria-hidden="true">
            <Image src="/images/icons/pages/chat.webp" alt="" width={26} height={26} className="size-[26px] object-contain" />
          </span>
          <label className="sr-only" htmlFor="cf-message">
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            placeholder="Message"
            required
            aria-invalid={!!state.errors?.message}
            aria-describedby={state.errors?.message ? "cf-message-err" : undefined}
            className="w-full resize-y rounded-r-lg bg-transparent px-4 py-4 text-[15px] text-ink placeholder:text-muted/80 focus:outline-none"
          />
        </div>
        {state.errors?.message && (
          <p id="cf-message-err" className="mt-1 text-[13px] text-red-700">
            {state.errors.message}
          </p>
        )}
      </div>

      {state.message && (
        <p role="alert" className="text-[14px] font-semibold text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-[54px] items-center gap-3 rounded-full bg-brand px-8 font-heading text-[18px] font-bold text-ink transition hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Message"}
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
        </svg>
      </button>
    </form>
  );
}
