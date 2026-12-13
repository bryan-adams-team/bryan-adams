"use server";

import { revalidatePath } from "next/cache";
import { Resend } from "resend";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";

export type PaymentSettingsState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;
const STATUSES = ["pending", "confirmed", "rejected"];

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function savePaymentSettings(
  _prev: PaymentSettingsState,
  formData: FormData
): Promise<PaymentSettingsState> {
  const { supabase } = await requireAdmin();

  const enabled = formData.get("enabled") === "on";
  const is_sample = formData.get("is_sample") === "on";
  const account_name = text(formData, "account_name");
  const bank_name = text(formData, "bank_name");
  const account_number = text(formData, "account_number");
  const instructions = text(formData, "instructions");
  const thanks_message = text(formData, "thanks_message");

  if ([account_name, bank_name, account_number].some((v) => v.length > 200)) {
    return { error: "Each account detail must be under 200 characters." };
  }
  if (instructions.length > 600) return { error: "Instructions must be under 600 characters." };
  if (thanks_message.length > 600) return { error: "The thank-you message must be under 600 characters." };
  if (enabled && !account_number) {
    return { error: "Add the account number before turning payments on." };
  }

  const { error } = await supabase
    .from("membership_payment_settings")
    .update({ enabled, is_sample, account_name, bank_name, account_number, instructions, thanks_message })
    .eq("id", 1);

  if (error) return { error: "Could not save. Please try again." };

  revalidatePath("/membership");
  return { ok: true };
}

async function emailThanks(email: string, reference: string, message: string) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || !message) return;

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Fan site <onboarding@resend.dev>",
      to: email,
      subject: "Your payment is confirmed",
      text: `${message}\n\nReference: ${reference}`,
    });
    if (error) console.error("Thank-you email refused:", error.message);
  } catch (err) {
    console.error("Could not send thank-you email:", err);
  }
}

export async function setOrderStatus(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  const status = text(formData, "status");
  if (!UUID.test(id) || !STATUSES.includes(status)) return;

  const { data: order } = await supabase
    .from("membership_orders")
    .select("email, reference, status, kind")
    .eq("id", id)
    .maybeSingle();
  if (!order) return;

  await supabase
    .from("membership_orders")
    .update({
      status,
      confirmed_at: status === "confirmed" ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (status === "confirmed" && order.status !== "confirmed") {
    let message = "";
    if (order.kind === "ticket") {
      const t = await getContent();
      message = t("ticket_thanks");
    } else {
      const { data: s } = await supabase
        .from("membership_payment_settings")
        .select("thanks_message")
        .eq("id", 1)
        .maybeSingle();
      message = s?.thanks_message ?? "";
    }
    await emailThanks(order.email, order.reference, message);
  }

  revalidatePath("/admin/payments");
}

export async function deleteOrder(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!UUID.test(id)) return;

  const { data } = await supabase
    .from("membership_orders")
    .select("proof_path")
    .eq("id", id)
    .maybeSingle();

  await supabase.from("membership_orders").delete().eq("id", id);
  if (data?.proof_path) {
    await supabase.storage.from("payment-proofs").remove([data.proof_path]);
  }

  revalidatePath("/admin/payments");
}