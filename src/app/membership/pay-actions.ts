"use server";

import sharp from "sharp";
import { randomBytes } from "crypto";
import { createPublicClient } from "@/lib/supabase/public";
import { createAdminClient } from "@/lib/supabase/admin";
import { getContent } from "@/lib/content";

export type PayState = { error?: string; ok?: boolean; reference?: string };

export type StatusState = {
  result?: "pending" | "confirmed" | "rejected" | "notfound";
  thanks?: string;
  error?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID = /^[0-9a-f-]{36}$/i;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_INPUT = 5 * 1024 * 1024;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeReference() {
  const bytes = randomBytes(8);
  let code = "";
  for (const b of bytes) code += ALPHABET[b % ALPHABET.length];
  return `BA-${code}`;
}

export async function submitPayment(_prev: PayState, formData: FormData): Promise<PayState> {
  // Hidden field that only bots fill in
  if (String(formData.get("website") ?? "") !== "") return { ok: true, reference: "BA-00000000" };

  const tierId = String(formData.get("tier_id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const file = formData.get("proof");

  if (!UUID.test(tierId)) return { error: "Choose a membership tier." };
  if (!name || name.length > 120) return { error: "Please enter your name." };
  if (!EMAIL.test(email) || email.length > 160) return { error: "Please enter a valid email address." };
  if (!(file instanceof File) || file.size === 0) return { error: "Please upload your proof of payment." };
  if (!ALLOWED.includes(file.type)) return { error: "Use a JPG, PNG or WebP image." };
  if (file.size > MAX_INPUT) return { error: "The image is larger than 5 MB." };

  const supabase = createPublicClient();

  const { data: settings } = await supabase
    .from("membership_payment_settings")
    .select("enabled")
    .eq("id", 1)
    .eq("enabled", true)
    .maybeSingle();
  if (!settings) return { error: "Payments are not open right now." };

  // Price and name come from the database, never from the browser
  const { data: tier } = await supabase
    .from("membership_tiers")
    .select("name, price_text")
    .eq("id", tierId)
    .eq("published", true)
    .maybeSingle();
  if (!tier) return { error: "That tier is not available." };

  const admin = createAdminClient();

  const { count } = await admin
    .from("membership_orders")
    .select("id", { count: "exact", head: true })
    .eq("email", email)
    .eq("status", "pending");
  if ((count ?? 0) >= 5) {
    return { error: "You already have several payments waiting. Please wait for confirmation." };
  }

  let compressed: Buffer;
  try {
    compressed = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    return { error: "Could not read that image. Try another file." };
  }

  const reference = makeReference();
  const path = `${reference}.webp`;

  const { error: uploadError } = await admin.storage
    .from("payment-proofs")
    .upload(path, compressed, { contentType: "image/webp", upsert: false });

  if (uploadError) {
    console.error("Proof upload failed:", uploadError.message);
    return { error: "Upload failed. Please try again." };
  }

  const { error: insertError } = await admin.from("membership_orders").insert({
    reference,
    tier_name: tier.name,
    price_text: tier.price_text,
    name,
    email,
    proof_path: path,
  });

  if (insertError) {
    console.error("Order save failed:", insertError.message);
    await admin.storage.from("payment-proofs").remove([path]);
    return { error: "Could not save your payment. Please try again." };
  }

  return { ok: true, reference };
}

export async function checkPayment(_prev: StatusState, formData: FormData): Promise<StatusState> {
  const reference = String(formData.get("reference") ?? "").trim().toUpperCase();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!/^BA-[A-Z0-9]{8}$/.test(reference) || !EMAIL.test(email)) {
    return { error: "Enter your reference code and the email you used." };
  }

  const admin = createAdminClient();
  const { data } = await admin
    .from("membership_orders")
    .select("status, kind")
    .eq("reference", reference)
    .eq("email", email)
    .maybeSingle();

  if (!data) return { result: "notfound" };

  if (data.status === "confirmed") {
    if (data.kind === "ticket") {
      const t = await getContent();
      return { result: "confirmed", thanks: t("ticket_thanks") };
    }

    const { data: s } = await admin
      .from("membership_payment_settings")
      .select("thanks_message")
      .eq("id", 1)
      .maybeSingle();
    return { result: "confirmed", thanks: s?.thanks_message ?? "" };
  }

  return { result: data.status === "rejected" ? "rejected" : "pending" };
}