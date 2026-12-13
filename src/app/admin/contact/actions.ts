"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type ContactState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function refresh() {
  revalidatePath("/", "layout");
}

export async function saveEmailSettings(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const { supabase } = await requireAdmin();

  const enabled = formData.get("email_enabled") === "on";
  const display = String(formData.get("display_email") ?? "").trim();
  const recipient = String(formData.get("recipient_email") ?? "").trim();
  const intro = String(formData.get("intro") ?? "").trim();

  if (display && !EMAIL.test(display)) return { error: "The display email is not valid." };
  if (recipient && !EMAIL.test(recipient)) return { error: "The recipient email is not valid." };
  if (intro.length > 400) return { error: "The intro text must be under 400 characters." };
  if (enabled && !recipient) {
    return { error: "Add a recipient email before turning email enquiries on." };
  }

  const a = await supabase
    .from("contact_settings")
    .update({ email_enabled: enabled, display_email: display, intro })
    .eq("id", 1);
  const b = await supabase
    .from("contact_private")
    .update({ recipient_email: recipient })
    .eq("id", 1);

  if (a.error || b.error) return { error: "Could not save the settings. Please try again." };

  refresh();
  return { ok: true };
}

export async function savePlatform(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();
  const enabled = formData.get("enabled") === "on";

  if (!name || name.length > 60) return { error: "Enter a platform name (up to 60 characters)." };

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { error: "Enter a full link, starting with https://" };
  }
  if (parsed.protocol !== "https:") return { error: "The link must start with https://" };

  const values = { name, url: parsed.toString(), enabled };

  if (id) {
    if (!UUID.test(id)) return { error: "Invalid platform." };
    const { error } = await supabase.from("contact_platforms").update(values).eq("id", id);
    if (error) return { error: "Could not save the platform." };
  } else {
    const { error } = await supabase.from("contact_platforms").insert(values);
    if (error) return { error: "Could not add the platform." };
  }

  refresh();
  return { ok: true };
}

export async function deletePlatform(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("contact_platforms").delete().eq("id", id);
  refresh();
}