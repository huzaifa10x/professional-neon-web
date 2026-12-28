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

/** Dialling codes for the phone field; the UAE is first and the default. */
const DIAL_CODES: [flag: string, country: string, code: string][] = [
  ["🇦🇪", "United Arab Emirates", "+971"],
  ["🇸🇦", "Saudi Arabia", "+966"],
  ["🇶🇦", "Qatar", "+974"],
  ["🇰🇼", "Kuwait", "+965"],
  ["🇧🇭", "Bahrain", "+973"],
  ["🇴🇲", "Oman", "+968"],
  ["🇪🇬", "Egypt", "+20"],
  ["🇯🇴", "Jordan", "+962"],
  ["🇱🇧", "Lebanon", "+961"],
  ["🇮🇶", "Iraq", "+964"],
  ["🇹🇷", "Turkey", "+90"],
  ["🇮🇳", "India", "+91"],
  ["🇵🇰", "Pakistan", "+92"],
  ["🇧🇩", "Bangladesh", "+880"],
  ["🇱🇰", "Sri Lanka", "+94"],
  ["🇳🇵", "Nepal", "+977"],
  ["🇵🇭", "Philippines", "+63"],
  ["🇨🇳", "China", "+86"],
  ["🇯🇵", "Japan", "+81"],
  ["🇰🇷", "South Korea", "+82"],
  ["🇸🇬", "Singapore", "+65"],
  ["🇲🇾", "Malaysia", "+60"],
  ["🇮🇩", "Indonesia", "+62"],
  ["🇹🇭", "Thailand", "+66"],
  ["🇦🇺", "Australia", "+61"],
  ["🇳🇿", "New Zealand", "+64"],
  ["🇬🇧", "United Kingdom", "+44"],
  ["🇮🇪", "Ireland", "+353"],
  ["🇫🇷", "France", "+33"],
  ["🇩🇪", "Germany", "+49"],
  ["🇮🇹", "Italy", "+39"],
  ["🇪🇸", "Spain", "+34"],
  ["🇵🇹", "Portugal", "+351"],
  ["🇳🇱", "Netherlands", "+31"],
  ["🇧🇪", "Belgium", "+32"],
  ["🇨🇭", "Switzerland", "+41"],
  ["🇦🇹", "Austria", "+43"],
  ["🇸🇪", "Sweden", "+46"],
  ["🇳🇴", "Norway", "+47"],
  ["🇩🇰", "Denmark", "+45"],
  ["🇵🇱", "Poland", "+48"],
  ["🇬🇷", "Greece", "+30"],
  ["🇷🇺", "Russia", "+7"],
  ["🇺🇦", "Ukraine", "+380"],
  ["🇺🇸", "United States", "+1"],
  ["🇨🇦", "Canada", "+1"],
  ["🇲🇽", "Mexico", "+52"],
  ["🇧🇷", "Brazil", "+55"],
  ["🇿🇦", "South Africa", "+27"],
  ["🇳🇬", "Nigeria", "+234"],
  ["🇰🇪", "Kenya", "+254"],
  ["🇪🇹", "Ethiopia", "+251"],
  ["🇲🇦", "Morocco", "+212"],
  ["🇹🇳", "Tunisia", "+216"],
  ["🇩🇿", "Algeria", "+213"],
  ["🇸🇩", "Sudan", "+249"],
  ["🇺🇬", "Uganda", "+256"],
];
const UAE = "United Arab Emirates";
const codeOf = (country: string) => DIAL_CODES.find((d) => d[1] === country)?.[2] ?? "+971";

type Status = "idle" | "submitting" | "success" | "error";

const FALLBACK_ERROR = `Sorry, your message could not be sent. Please try again, or email ${contact.email} or call ${contact.phones.landline.display}.`;
const SUCCESS = "Thank you! Your message has been sent. Our team will get back to you as soon as possible.";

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
  /** Country picked in the phone field; its dialling code is put in front of the number when sending. */
  const [phoneCountry, setPhoneCountry] = useState(UAE);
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
      const data = await submitInquiry({
        ...values,
        phone: values.phone.trim() ? `${codeOf(phoneCountry)} ${values.phone.trim()}` : "",
      });
      setValues(emptyInquiry);
      setPhoneCountry(UAE);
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
                <div className="flex min-w-0 flex-1">
                  <span className={`relative flex shrink-0 items-center gap-1.5 !w-auto !rounded-r-none !border-r-0 !px-3 ${s.input}`}>
                    <span aria-hidden="true" className="text-[18px] leading-none">
                      {(DIAL_CODES.find((d) => d[1] === phoneCountry) ?? DIAL_CODES[0])[0]}
                    </span>
                    <span aria-hidden="true">{codeOf(phoneCountry)}</span>
                    <svg viewBox="0 0 12 8" className="size-2.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m1 1.5 5 5 5-5" />
                    </svg>
                    <select
                      aria-label="Country code"
                      value={phoneCountry}
                      onChange={(e) => setPhoneCountry(e.target.value)}
                      className="absolute inset-0 cursor-pointer opacity-0"
                    >
                      {DIAL_CODES.map(([flag, c, code]) => (
                        <option key={c} value={c} className="text-ink">
                          {flag} {c} ({code})
                        </option>
                      ))}
                    </select>
                  </span>
                  <input
                    id={fid(f.name)}
                    name={f.name}
                    type={f.type}
                    inputMode={f.type === "tel" ? "tel" : undefined}
                    placeholder={f.label}
                    autoComplete={f.autoComplete}
                    required={f.required}
                    maxLength={254}
                    value={values[f.name]}
                    onChange={(e) => update(f.name, e.target.value)}
                    aria-invalid={!!visibleErrors[f.name]}
                    aria-describedby={describe(f.name)}
                    className={`${s.input} min-w-0 !rounded-l-none`}
                  />
                </div>
              ) : (
                <input
                  id={fid(f.name)}
                  name={f.name}
                  type={f.type}
                  inputMode={f.type === "tel" ? "tel" : undefined}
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
              <span className="flex w-[52px] shrink-0 justify-center pt-[14px]" aria-hidden="true">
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
