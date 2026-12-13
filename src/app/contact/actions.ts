"use server";

import { Resend } from "resend";
import { createPublicClient } from "@/lib/supabase/public";
import { createAdminClient } from "@/lib/supabase/admin";

export type EnquiryState = { error?: string; ok?: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function forwardByEmail(name: string, email: string, message: string) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || !process.env.SUPABASE_SECRET_KEY) {
      console.error("Email not sent: RESEND_API_KEY or SUPABASE_SECRET_KEY is missing in .env.local");
      return;
    }

    const admin = createAdminClient();
    const { data, error: readError } = await admin
      .from("contact_private")
      .select("recipient_email")
      .eq("id", 1)
      .single();

    if (readError) {
      console.error("Could not read the recipient email:", readError.message);
      return;
    }

    const to = data?.recipient_email;
    if (!to) {
      console.error("Email not sent: no recipient email saved in Contact settings.");
      return;
    }

    const cleanName = name.replace(/[\r\n]+/g, " ").slice(0, 80);

    const resend = new Resend(apiKey);
    const { data: sent, error: sendError } = await resend.emails.send({
      from: "Fan site <onboarding@resend.dev>",
      to,
      replyTo: email,
      subject: `New fan enquiry from ${cleanName}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (sendError) {
      console.error("Resend refused the email:", sendError.message);
    } else {
      console.log("Enquiry email sent. Resend id:", sent?.id);
    }
  } catch (err) {
    // The enquiry is already saved in the database, so a failed email is not fatal.
    console.error("Could not forward enquiry by email:", err);
  }
}

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData
): Promise<EnquiryState> {
  // Hidden field that only bots fill in
  if (String(formData.get("website") ?? "") !== "") {
    console.log("Enquiry ignored: hidden spam field was filled in.");
    return { ok: true };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || name.length > 120) return { error: "Please enter your full name." };
  if (!EMAIL.test(email) || email.length > 160) {
    return { error: "Please enter a valid email address." };
  }
  if (!message || message.length > 3000) {
    return { error: "Please write a message (up to 3000 characters)." };
  }

  const supabase = createPublicClient();
  const { error } = await supabase.from("enquiries").insert({ name, email, message });

  if (error) {
    console.error("Could not save the enquiry:", error.message);
    return { error: "Your message could not be sent. Please try again later." };
  }

  await forwardByEmail(name, email, message);

  return { ok: true };
}