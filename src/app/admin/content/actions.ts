"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { FIELDS } from "@/lib/content-defaults";

export type ContentState = { error?: string; ok?: boolean };

export async function saveContent(
  _prev: ContentState,
  formData: FormData
): Promise<ContentState> {
  const { supabase } = await requireAdmin();

  const group = String(formData.get("group") ?? "");
  const fields = FIELDS.filter((f) => f.group === group);
  if (fields.length === 0) return { error: "Unknown section." };

  const toSave: { key: string; value: string }[] = [];
  const toReset: string[] = [];

  for (const f of fields) {
    const value = String(formData.get(f.key) ?? "").trim();
    if (value.length > 2000) return { error: `“${f.label}” is longer than 2000 characters.` };

    // Empty or same as the original: remove the saved copy so the original shows
    if (value === "" || value === f.value) toReset.push(f.key);
    else toSave.push({ key: f.key, value });
  }

  if (toSave.length > 0) {
    const { error } = await supabase.from("site_content").upsert(toSave);
    if (error) return { error: "Could not save. Please try again." };
  }
  if (toReset.length > 0) {
    const { error } = await supabase.from("site_content").delete().in("key", toReset);
    if (error) return { error: "Could not save. Please try again." };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}