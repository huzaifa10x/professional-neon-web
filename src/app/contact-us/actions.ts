"use server";

import { contact } from "@/lib/site";

export type ContactState = { status: "idle" | "sent" | "error"; message?: string; errors?: Partial<Record<Field, string>> };
type Field = "name" | "email" | "phone" | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends the contact form by email through Resend (https://resend.com).
 * Needs RESEND_API_KEY and CONTACT_FROM (a sender on a domain verified in Resend);
 * CONTACT_TO defaults to the published email address.
 */
export async function sendContactMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Bots fill the hidden field; pretend it worked.
  if (form.get("company")) return { status: "sent" };

  const value = (k: Field) => String(form.get(k) ?? "").trim();
  const data = { name: value("name"), email: value("email"), phone: value("phone"), message: value("message") };

  const errors: ContactState["errors"] = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !/^[+\d\s()-]{6,20}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!data.message) errors.message = "Please write a message.";
  if (Object.values(data).some((v) => v.length > 5000)) errors.message = "Your message is too long.";
  if (Object.keys(errors).length) return { status: "error", errors };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set.");
    return { status: "error", message: `Sorry, the form isn't working right now. Please email ${contact.email} or call ${contact.phones.landline.display}.` };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO || contact.email],
      reply_to: data.email,
      subject: `Website enquiry from ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend returned", res.status, await res.text());
    return { status: "error", message: `Sorry, your message could not be sent. Please email ${contact.email} or call ${contact.phones.landline.display}.` };
  }
  return { status: "sent" };
}
