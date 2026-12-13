"use server";

import sharp from "sharp";
import { randomBytes } from "crypto";
import { createPublicClient } from "@/lib/supabase/public";
import { createAdminClient } from "@/lib/supabase/admin";

export type TicketState = { error?: string; ok?: boolean; reference?: string };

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

export async function submitTicketOrder(
  _prev: TicketState,
  formData: FormData
): Promise<TicketState> {
  // Hidden field that only bots fill in
  if (String(formData.get("website") ?? "") !== "") return { ok: true, reference: "BA-00000000" };

  const showId = String(formData.get("show_id") ?? "");
  const qty = Math.round(Number(formData.get("qty")));
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const file = formData.get("proof");

  if (!UUID.test(showId)) return { error: "Choose a show." };
  if (!Number.isInteger(qty) || qty < 1 || qty > 10) return { error: "Choose 1 to 10 tickets." };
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

  // Show details and price come from the database, never from the browser
  const { data: show } = await supabase
    .from("shows")
    .select("date, venue, city, own_tickets, own_price_text, sold_out")
    .eq("id", showId)
    .eq("published", true)
    .maybeSingle();

  const today = new Date().toISOString().slice(0, 10);
  if (!show || !show.own_tickets || show.sold_out || show.date < today) {
    return { error: "Tickets for this show cannot be bought here." };
  }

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
    kind: "ticket",
    tier_name: `Ticket ×${qty} · ${show.venue}, ${show.city} · ${show.date}`,
    price_text: show.own_price_text,
    name,
    email,
    proof_path: path,
  });

  if (insertError) {
    console.error("Ticket order save failed:", insertError.message);
    await admin.storage.from("payment-proofs").remove([path]);
    return { error: "Could not save your payment. Please try again." };
  }

  return { ok: true, reference };
}