"use client";

import Image from "next/image";
import { useId, useRef, useState, type FormEvent } from "react";
import { contact } from "@/lib/site";
import {
  emptyInquiry,
  plainMessage,
  submitInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from "@/lib/inquiry";
import { useRecaptcha } from "./useRecaptcha";

/**
 * The site's one contact / inquiry form. Every form on the site should be this component,
 * so they all share the same validation, CAPTCHA and submission (see lib/inquiry.ts).
 *
 * - variant "default": white card style with icon boxes (Contact Us page).
 * - variant "compact": plain inputs, name and email side by side from `sm` up.
 * - variant "dark": like compact, for dark sections.
 */
type Variant = "default" | "compact" | "dark";

type Props = {
  variant?: Variant;
  /** Optional heading shown above the fields (rendered as a <p>, so page heading order is untouched). */
  title?: string;
  submitLabel?: string;
  className?: string;
};

const fields: {
  name: Exclude<InquiryField, "message">;
  label: string;
  type: string;
  icon: string;
  autoComplete: string;
  required: boolean;
}[] = [
  { name: "name", label: "Name", type: "text", icon: "person", autoComplete: "name", required: true },
  { name: "email", label: "Email Address", type: "email", icon: "mail", autoComplete: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", icon: "phone", autoComplete: "tel", required: false },
];

type Status = "idle" | "submitting" | "success" | "error";

const FALLBACK_ERROR = `Sorry, your message could not be sent. Please try again, or email ${contact.email} or call ${contact.phones.landline.display}.`;
const SUCCESS = "Thank you! Your message has been sent. Our team will get back to you as soon as possible.";

// Accept UAE mobile and landline numbers only; the country code is shown separately in the field.
function normalizeUAEPhone(value: string): string | null {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("00971")) digits = digits.slice(5);
  else if (digits.startsWith("971")) digits = digits.slice(3);

  if (digits.startsWith("0")) digits = digits.slice(1);

  const mobile = /^5[024568]\d{7}$/;
  const landline = /^[234679]\d{7}$/;

  return mobile.test(digits) || landline.test(digits) ? `+971${digits}` : null;
}


const styles = {
  default: {
    input:
      "h-[52px] w-full rounded-lg border border-line bg-white px-5 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
    textareaWrap:
      "flex rounded-lg border border-line bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/40",
    textarea:
      "w-full resize-y rounded-r-lg bg-transparent px-4 py-4 text-[15px] text-ink placeholder:text-muted/80 focus:outline-none",
    error: "text-red-700",
    title: "font-heading text-[24px] font-bold leading-tight text-ink",
  },
  compact: {
    input:
      "h-12 w-full rounded-lg border border-line bg-white px-4 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
    textareaWrap: "",
    textarea:
      "w-full resize-y rounded-lg border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
    error: "text-red-700",
    title: "font-heading text-[22px] font-bold leading-tight text-ink",
  },
  dark: {
    input:
      "h-12 w-full rounded-lg border border-white/20 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
    textareaWrap: "",
    textarea:
      "w-full resize-y rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-white/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
    error: "text-red-300",
    title: "font-heading text-[22px] font-bold leading-tight text-white",
  },
} satisfies Record<Variant, Record<string, string>>;

export function InquiryForm({ variant = "default", title, submitLabel = "Send Message", className = "" }: Props) {
  const id = useId();
  const fid = (name: string) => `${id}-${name}`;
  const s = styles[variant];
  const withIcons = variant === "default";

  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { enabled: captchaOn, token: captchaToken, status: captchaStatus, reset: resetCaptcha, containerRef: captchaRef } =
    useRecaptcha(variant === "dark" ? "dark" : "light");
  const submitting = status === "submitting";

  // Errors shown for the current values: field errors once a submit was tried, CAPTCHA until solved.
  const visibleErrors: InquiryErrors = {
    ...(attempted ? validateInquiry(values) : errors),
    captcha: captchaToken ? undefined : errors.captcha,
  };

  function update(name: InquiryField, value: string) {
    if (name === "phone") {
      value = value.replace(/[^\d+\s()-]/g, "").slice(0, 24);
    }
    setValues((v) => ({ ...v, [name]: value }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setAttempted(true);

    const found = validateInquiry(values);
    const normalizedPhone = values.phone.trim() ? normalizeUAEPhone(values.phone) : "";
    if (values.phone.trim() && !normalizedPhone) {
      found.phone = "Please enter a valid UAE phone number (e.g. 50 123 4567). Only UAE numbers are accepted.";
    }
    if (captchaOn && !captchaToken) {
      found.captcha =
        captchaStatus === "failed"
          ? "The CAPTCHA couldn't load. Please check your connection and reload the page."
          : "Please confirm you're not a robot.";
    }
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      setFeedback("");
      const first = (["name", "email", "phone", "message"] as const).find((k) => found[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(first))}`)?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");
    try {
      // Real POST to the CMS form; success is only shown when the server accepts it.
      const data = await submitInquiry({ ...values, phone: normalizedPhone || "" });
      setValues(emptyInquiry);
      setErrors({});
      setAttempted(false);
      resetCaptcha();
      setStatus("success");
      setFeedback(plainMessage(data.message) || SUCCESS);
    } catch (err) {
      // A used CAPTCHA token can't be reused, so ask for a fresh one.
      resetCaptcha();
      setStatus("error");
      // Server rejections carry the server's message. Network failures (TypeError) and
      // non-JSON replies (SyntaxError) get a plain explanation instead of a technical one.
      const serverMessage = err instanceof Error && err.name === "Error" ? plainMessage(err.message) : "";
      setFeedback(serverMessage || FALLBACK_ERROR);
    }
  }

  const describe = (name: string) => (visibleErrors[name as InquiryField] ? `${fid(name)}-err` : undefined);
  const errorText = (name: InquiryField | "captcha", extraCls = "") =>
    visibleErrors[name] ? (
      <p id={`${fid(name)}-err`} className={`mt-1 text-[13px] ${s.error} ${extraCls}`}>
        {visibleErrors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className={`relative ${className}`}>
      {title && <p className={`mb-5 ${s.title}`}>{title}</p>}

      <fieldset disabled={submitting} className={`min-w-0 ${variant === "default" ? "space-y-4" : "grid gap-3 sm:grid-cols-2"}`}>
        {fields.map((f) => (
          <div key={f.name} className={variant !== "default" && f.name === "phone" ? "sm:col-span-2" : undefined}>
            <div className={withIcons ? "flex gap-3" : undefined}>
              {withIcons && (
                <span className="grid size-[52px] shrink-0 place-items-center rounded-lg border border-line bg-white" aria-hidden="true">
                  <Image src={`/images/icons/pages/${f.icon}.webp`} alt="" width={26} height={26} className="size-[26px] object-contain" />
                </span>
              )}
              <label className="sr-only" htmlFor={fid(f.name)}>
                {f.label}
                {f.required ? "" : " (optional)"}
              </label>
              {f.name === "phone" ? (
                <div className="relative min-w-0 flex-1">
                  <div
                    className={`absolute inset-y-0 left-0 z-10 flex items-center gap-2 rounded-l-lg border-r px-3.5 ${
                      variant === "dark"
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-line bg-gray-100 text-ink"
                    }`}
                    aria-label="Selected country: United Arab Emirates"
                    title="United Arab Emirates only"
                  >
                    <Image src="/images/icons/uae-flag.png" alt="UAE flag" width={20} height={14} className="size-[20px] object-contain" />
                    <span className="text-sm font-semibold">+971</span>
                  </div>
                  <input
                    id={fid(f.name)}
                    name={f.name}
                    type="tel"
                    inputMode="tel"
                    placeholder="50 123 4567"
                    autoComplete="tel-national"
                    required={f.required}
                    maxLength={24}
                    value={values[f.name]}
                    onChange={(e) => update(f.name, e.target.value)}
                    aria-invalid={!!visibleErrors[f.name]}
                    aria-describedby={describe(f.name)}
                    className={`${s.input} pl-[112px]`}
                  />
                </div>
              ) : (
                <input
                  id={fid(f.name)}
                  name={f.name}
                  type={f.type}
                  placeholder={f.label}
                  autoComplete={f.autoComplete}
                  required={f.required}
                  maxLength={f.name === "name" ? 200 : 254}
                  value={values[f.name]}
                  onChange={(e) => update(f.name, e.target.value)}
                  aria-invalid={!!visibleErrors[f.name]}
                  aria-describedby={describe(f.name)}
                  className={s.input}
                />
              )}
            </div>
            {errorText(f.name, withIcons ? "ml-16" : "")}
          </div>
        ))}

        <div className={variant === "default" ? undefined : "sm:col-span-2"}>
          {withIcons ? (
            <div className={s.textareaWrap}>
              <span className="grid w-[52px] shrink-0 place-items-center" aria-hidden="true">
                <Image src="/images/icons/pages/chat.webp" alt="" width={26} height={26} className="size-[26px] object-contain" />
              </span>
              <MessageBox fid={fid} value={values.message} onChange={(v) => update("message", v)} invalid={!!visibleErrors.message} describedBy={describe("message")} className={s.textarea} />
            </div>
          ) : (
            <MessageBox fid={fid} value={values.message} onChange={(v) => update("message", v)} invalid={!!visibleErrors.message} describedBy={describe("message")} className={s.textarea} />
          )}
          {errorText("message")}
        </div>

        {captchaOn && (
          <div className={variant === "default" ? undefined : "sm:col-span-2"}>
            {/* Google renders the "I'm not a robot" checkbox into this box (304×78). */}
            <div ref={captchaRef} className="min-h-[78px]" />
            {errorText("captcha")}
          </div>
        )}
      </fieldset>

      <div aria-live="polite" role="status" className="empty:hidden">
        {status === "success" && feedback && (
          <p className="mt-5 rounded-lg border border-green-700/25 bg-green-50 p-4 text-[15px] font-semibold text-green-800">{feedback}</p>
        )}
      </div>
      <div aria-live="assertive" role="alert" className="empty:hidden">
        {status === "error" && feedback && (
          <p className="mt-5 rounded-lg border border-red-700/25 bg-red-50 p-4 text-[14px] font-semibold text-red-800">{feedback}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`mt-5 inline-flex items-center gap-3 rounded-full bg-brand font-heading font-bold text-ink transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 ${
          variant === "default" ? "h-[54px] px-8 text-[18px]" : "h-12 px-7 text-[16px]"
        }`}
      >
        {submitting ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            {submitLabel}
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.3 8h9.4M8.7 4l4 4-4 4" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

function MessageBox({
  fid,
  value,
  onChange,
  invalid,
  describedBy,
  className,
}: {
  fid: (name: string) => string;
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  describedBy?: string;
  className: string;
}) {
  return (
    <>
      <label className="sr-only" htmlFor={fid("message")}>
        Message
      </label>
      <textarea
        id={fid("message")}
        name="message"
        rows={4}
        placeholder="Message"
        required
        maxLength={5000}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={className}
      />
    </>
  );
}
