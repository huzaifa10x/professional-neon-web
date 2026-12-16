/**
 * Everything the site's contact / inquiry form shares: the fields, validation and the
 * submission to the CMS form "contact-form". The form UI lives in components/forms/InquiryForm.tsx.
 */

/** The 10X CMS API for this company (NEXT_PUBLIC_CMS_API in .env.local / the host's settings). */
export const CMS_API = (process.env.NEXT_PUBLIC_CMS_API || "https://cms.10xksa.com/company/57492545/api").replace(/\/+$/, "");
const SUBMIT_URL = `${CMS_API}/forms/contact-form/submit`;
/** The CMS form's own success message, used if the response carries none. */
const CMS_SUCCESS = "Thank you! We will get back to you shortly.";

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
 * Posts an inquiry to the CMS (fields: name, email, phone, message). Always a real network
 * request: nothing here fakes a response. Resolves with the server's message on success;
 * throws an Error with the server's message (its first field error when it lists them, e.g.
 * 422 "The Email field is required.") or "Failed to submit form".
 */
export async function submitInquiry(values: InquiryValues): Promise<{ message?: string }> {
  const { name, email, phone, message } = trimmed(values);

  const response = await fetch(SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ name, email, phone, message }),
  });

  const data: { success?: boolean; message?: string; errors?: Record<string, string[]> } | null = await response
    .json()
    .catch(() => null);
  if (!response.ok || data?.success === false) {
    const fieldError = data?.errors && Object.values(data.errors).flat()[0];
    throw new Error(fieldError || data?.message || "Failed to submit form");
  }
  return { message: data?.message || CMS_SUCCESS };
}

/** Server messages can contain markup; show them as plain text. */
export function plainMessage(text: unknown) {
  return typeof text === "string" ? text.replace(/<[^>]*>/g, "").trim() : "";
}
