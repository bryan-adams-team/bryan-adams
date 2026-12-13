"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type DonationState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function saveDonationSettings(
  _prev: DonationState,
  formData: FormData
): Promise<DonationState> {
  const { supabase } = await requireAdmin();

  const campaign_title = text(formData, "campaign_title");
  const campaign_text = text(formData, "campaign_text");
  const notice = text(formData, "notice");

  if (!campaign_title || campaign_title.length > 120) return { error: "Enter a campaign title (up to 120 characters)." };
  if (campaign_text.length > 2000) return { error: "The campaign text must be under 2000 characters." };
  if (notice.length > 500) return { error: "The notice must be under 500 characters." };

  const { error } = await supabase
    .from("donation_settings")
    .update({ campaign_title, campaign_text, notice })
    .eq("id", 1);

  if (error) return { error: "Could not save. Please try again." };

  revalidatePath("/donate");
  return { ok: true };
}

export async function saveDonationMethod(
  _prev: DonationState,
  formData: FormData
): Promise<DonationState> {
  const { supabase } = await requireAdmin();

  const id = text(formData, "id");
  const kind = text(formData, "kind");
  const name = text(formData, "name");
  const instructions = text(formData, "instructions");
  const account_name = text(formData, "account_name");
  const bank_name = text(formData, "bank_name");
  const account_number = text(formData, "account_number");
  const network = text(formData, "network");
  const wallet_address = text(formData, "wallet_address");
  const sort_order = Math.round(Number(formData.get("sort_order") ?? 0));
  const enabled = formData.get("enabled") === "on";
  const is_sample = formData.get("is_sample") === "on";

  if (kind !== "bank" && kind !== "crypto") return { error: "Choose bank transfer or cryptocurrency." };
  if (!name || name.length > 60) return { error: "Enter a name (up to 60 characters)." };
  if (instructions.length > 600) return { error: "Instructions must be under 600 characters." };
  if ([account_name, bank_name, account_number, network, wallet_address].some((v) => v.length > 200)) {
    return { error: "Each detail must be under 200 characters." };
  }
  if (!Number.isFinite(sort_order)) return { error: "Order must be a number." };

  if (enabled && kind === "bank" && !account_number) {
    return { error: "Add the account number before turning this method on." };
  }
  if (enabled && kind === "crypto" && !wallet_address) {
    return { error: "Add the wallet address before turning this method on." };
  }

  const values =
    kind === "bank"
      ? { kind, name, enabled, is_sample, instructions, account_name, bank_name, account_number, network: "", wallet_address: "", sort_order }
      : { kind, name, enabled, is_sample, instructions, account_name: "", bank_name: "", account_number: "", network, wallet_address, sort_order };

  if (id) {
    if (!UUID.test(id)) return { error: "Invalid method." };
    const { error } = await supabase.from("donation_methods").update(values).eq("id", id);
    if (error) return { error: "Could not save the method." };
  } else {
    const { error } = await supabase.from("donation_methods").insert(values);
    if (error) return { error: "Could not add the method." };
  }

  revalidatePath("/donate");
  revalidatePath("/admin/donations");
  return { ok: true };
}

export async function deleteDonationMethod(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!UUID.test(id)) return;

  await supabase.from("donation_methods").delete().eq("id", id);
  revalidatePath("/donate");
  revalidatePath("/admin/donations");
}