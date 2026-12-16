/**
 * Everything the site's contact / inquiry form shares: the fields, validation and the
 * submission to the WordPress endpoint. The form UI lives in components/forms/InquiryForm.tsx.
 */

/** Google reCAPTCHA v2 ("I'm not a robot") site key. Empty = CAPTCHA turned off. */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

export type InquiryField = "name" | "email" | "phone" | "message";
export type InquiryValues = Record<InquiryField, string>;
export type InquiryErrors = Partial<Record<InquiryField | "captcha", string>>;

export const emptyInquiry: InquiryValues = { name: "", email: "", phone: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{6,20}$/;
const MAX_LENGTH = 5000;

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const v = trimmed(values);
  const errors: InquiryErrors = {};
  if (!v.name) errors.name = "Please enter your name.";
  if (!v.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email)) errors.email = "Please enter a valid email address.";
  if (v.phone && !PHONE_RE.test(v.phone)) errors.phone = "Please enter a valid phone number.";
  if (!v.message) errors.message = "Please write a message.";
  else if (v.message.length > MAX_LENGTH) errors.message = "Your message is too long.";
  if (v.name.length > 200) errors.name = "Your name is too long.";
  return errors;
}

export function trimmed(values: InquiryValues): InquiryValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    message: values.message.trim(),
  };
}

/**
 * Posts an inquiry to the WordPress endpoint. Always a real network request: nothing here
 * fakes a response. The live site sends no service, so `service` is always "".
 * Resolves with the server's JSON on success; throws an Error with the server's message
 * (or "Failed to submit form") when the server rejects it.
 */
export async function submitInquiry(values: InquiryValues): Promise<{ message?: string }> {
  const { name, email, phone, message } = trimmed(values);

  const response = await fetch("https://api.professionalneon.ae/wp-json/ccf/v1/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      phone,
      // service: "",
      message,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.message || "Failed to submit form");
  }
  return data ?? {};
}

/** WordPress messages can contain markup; show them as plain text. */
export function plainMessage(text: unknown) {
  return typeof text === "string" ? text.replace(/<[^>]*>/g, "").trim() : "";
}
