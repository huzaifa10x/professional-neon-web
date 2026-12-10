/**
 * Everything the site's contact / inquiry form shares: the fields, validation and the
 * submission to the WordPress endpoint. The form UI lives in components/forms/InquiryForm.tsx.
 */

export const INQUIRY_ENDPOINT = "https://professionalneon.ae/wp-json/ccf/v1/submit";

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

export type InquiryResult = { ok: true; message?: string } | { ok: false; message?: string };

/**
 * Posts an inquiry to the WordPress endpoint. The live site sends no service, so `service`
 * is always "". The endpoint's response format isn't documented: any 2xx counts as sent
 * unless its JSON says `success: false`, and a `message` in the JSON is shown to the visitor.
 */
export async function submitInquiry(values: InquiryValues): Promise<InquiryResult> {
  const { name, email, phone, message } = trimmed(values);

  let response: Response;
  try {
    response = await fetch(INQUIRY_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        service: "",
        message,
      }),
    });
  } catch {
    return { ok: false, message: "We couldn't reach our server. Please check your connection and try again." };
  }

  const data: unknown = await response.json().catch(() => null);
  const body = data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  const apiMessage = typeof body.message === "string" && body.message.trim() ? stripTags(body.message) : undefined;

  if (!response.ok || body.success === false || body.status === "error") {
    return { ok: false, message: apiMessage };
  }
  return { ok: true, message: apiMessage };
}

/** WordPress messages can contain markup; show them as plain text. */
function stripTags(text: string) {
  return text.replace(/<[^>]*>/g, "").trim();
}
