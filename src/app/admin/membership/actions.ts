"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type TierState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;

export async function saveTier(_prev: TierState, formData: FormData): Promise<TierState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const price_text = String(formData.get("price_text") ?? "").trim();
  const sort_order = Math.round(Number(formData.get("sort_order") ?? 0));
  const published = formData.get("published") === "on";
  const is_sample = formData.get("is_sample") === "on";

  const lines = String(formData.get("benefits") ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (!name || name.length > 40) return { error: "Enter a tier name (up to 40 characters)." };
  if (price_text.length > 60) return { error: "The price line must be under 60 characters." };
  if (lines.length > 8) return { error: "Use at most 8 benefits." };
  if (lines.some((l) => l.length > 120)) return { error: "Each benefit must be under 120 characters." };
  if (!Number.isFinite(sort_order)) return { error: "Order must be a number." };

  const values = { name, price_text, benefits: lines.join("\n"), sort_order, published, is_sample };

  if (id) {
    if (!UUID.test(id)) return { error: "Invalid tier." };
    const { error } = await supabase.from("membership_tiers").update(values).eq("id", id);
    if (error) return { error: "Could not save the tier." };
  } else {
    const { error } = await supabase.from("membership_tiers").insert(values);
    if (error) return { error: "Could not add the tier." };
  }

  revalidatePath("/membership");
  revalidatePath("/admin/membership");
  return { ok: true };
}

export async function deleteTier(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("membership_tiers").delete().eq("id", id);
  revalidatePath("/membership");
  revalidatePath("/admin/membership");
}