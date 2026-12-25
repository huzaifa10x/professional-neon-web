"use client";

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
 * - variant "default": white card style, two columns from `sm` up (Contact Us page).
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

/** Services offered in the "Choose Service" list. */
const SERVICES = ["Exhibition Stands", "Event Production", "Signage", "Fencing", "Hoarding", "Printing", "Other"];

/** Dialling codes for the phone and WhatsApp fields; the UAE is first and the default. */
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

  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  // Extra fields the CMS form has no slot for: they are sent inside the phone and message text.
  const [extra, setExtra] = useState({ service: "", phoneCountry: UAE, whatsapp: "", whatsappCountry: UAE });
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
      const details = [
        extra.service && `Service: ${extra.service}`,
        extra.whatsapp.trim() && `WhatsApp: ${codeOf(extra.whatsappCountry)} ${extra.whatsapp.trim()}`,
      ].filter(Boolean);
      const data = await submitInquiry({
        ...values,
        phone: values.phone.trim() ? `${codeOf(extra.phoneCountry)} ${values.phone.trim()}` : "",
        message: details.length ? `${details.join("\n")}\n\n${values.message}` : values.message,
      });
      setValues(emptyInquiry);
      setExtra({ service: "", phoneCountry: UAE, whatsapp: "", whatsappCountry: UAE });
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

      <fieldset disabled={submitting} className="grid min-w-0 gap-3 sm:grid-cols-2">
        <div>
          <label className="sr-only" htmlFor={fid("name")}>
            Enter Your Name
          </label>
          <input
            id={fid("name")}
            name="name"
            type="text"
            placeholder="Enter Your Name *"
            autoComplete="name"
            required
            maxLength={200}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!visibleErrors.name}
            aria-describedby={describe("name")}
            className={s.input}
          />
          {errorText("name")}
        </div>

        <div>
          <label className="sr-only" htmlFor={fid("email")}>
            Enter Your Email Address
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            placeholder="Enter Your Email Address *"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!visibleErrors.email}
            aria-describedby={describe("email")}
            className={s.input}
          />
          {errorText("email")}
        </div>

        <div>
          <label className="sr-only" htmlFor={fid("service")}>
            Choose Service (optional)
          </label>
          <select
            id={fid("service")}
            name="service"
            value={extra.service}
            onChange={(e) => setExtra((x) => ({ ...x, service: e.target.value }))}
            className={`${s.input} appearance-none bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10 ${extra.service ? "" : variant === "dark" ? "text-white/60" : "text-muted/80"}`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%235b6873' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m1 1.5 5 5 5-5'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Choose Service</option>
            {SERVICES.map((sv) => (
              <option key={sv} value={sv} className="text-ink">
                {sv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <PhoneRow
            id={fid("phone")}
            label="Phone Number (optional)"
            name="phone"
            autoComplete="tel-national"
            country={extra.phoneCountry}
            onCountry={(c) => setExtra((x) => ({ ...x, phoneCountry: c }))}
            value={values.phone}
            onChange={(v) => update("phone", v)}
            invalid={!!visibleErrors.phone}
            describedBy={describe("phone")}
            inputCls={s.input}
          />
          {errorText("phone")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fid("whatsapp")} className={`mb-1.5 block text-[13.5px] font-semibold ${variant === "dark" ? "text-white/85" : "text-ink-2"}`}>
            WhatsApp Number (Optional for UAE)
          </label>
          <PhoneRow
            id={fid("whatsapp")}
            name="whatsapp"
            autoComplete="off"
            country={extra.whatsappCountry}
            onCountry={(c) => setExtra((x) => ({ ...x, whatsappCountry: c }))}
            value={extra.whatsapp}
            onChange={(v) => setExtra((x) => ({ ...x, whatsapp: v.replace(/[^\d\s()-]/g, "").slice(0, 20) }))}
            inputCls={s.input}
          />
        </div>

        <div className="sm:col-span-2">
          <MessageBox
            fid={fid}
            value={values.message}
            onChange={(v) => update("message", v)}
            invalid={!!visibleErrors.message}
            describedBy={describe("message")}
            className={variant === "default" ? styles.compact.textarea : s.textarea}
          />
          {errorText("message")}
        </div>

        {captchaOn && (
          <div className="sm:col-span-2">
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
        Your Query / Feedback
      </label>
      <textarea
        id={fid("message")}
        name="message"
        rows={4}
        placeholder="Your Query / Feedback *"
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

/** A phone input with a country dialling-code picker in front (flag and code, UAE by default). */
function PhoneRow({
  id,
  label,
  name,
  autoComplete,
  country,
  onCountry,
  value,
  onChange,
  invalid = false,
  describedBy,
  inputCls,
}: {
  id: string;
  /** Screen-reader label; omit when a visible label points at `id`. */
  label?: string;
  name: string;
  autoComplete: string;
  country: string;
  onCountry: (country: string) => void;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
  inputCls: string;
}) {
  const current = DIAL_CODES.find((d) => d[1] === country) ?? DIAL_CODES[0];
  return (
    <div className="flex">
      {label && (
        <label className="sr-only" htmlFor={id}>
          {label}
        </label>
      )}
      <span className={`relative flex shrink-0 items-center gap-1.5 !w-auto !rounded-r-none !border-r-0 !px-3 ${inputCls}`}>
        <span aria-hidden="true" className="text-[18px] leading-none">
          {current[0]}
        </span>
        <span aria-hidden="true" className="text-[15px]">
          {current[2]}
        </span>
        <svg viewBox="0 0 12 8" className="size-2.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m1 1.5 5 5 5-5" />
        </svg>
        <select
          aria-label="Country code"
          value={country}
          onChange={(e) => onCountry(e.target.value)}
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
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete={autoComplete}
        maxLength={20}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${inputCls} min-w-0 !rounded-l-none`}
      />
    </div>
  );
}
