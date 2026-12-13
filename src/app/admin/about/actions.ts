"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type AboutState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;

export async function saveAbout(_prev: AboutState, formData: FormData): Promise<AboutState> {
  const { supabase } = await requireAdmin();

  const hero_text = String(formData.get("hero_text") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (hero_text.length > 300) return { error: "The intro line must be under 300 characters." };
  if (body.length > 8000) return { error: "The biography must be under 8000 characters." };

  const { error } = await supabase.from("about_page").update({ hero_text, body }).eq("id", 1);
  if (error) return { error: "Could not save. Please try again." };

  revalidatePath("/about");
  return { ok: true };
}

export async function saveMilestone(
  _prev: AboutState,
  formData: FormData
): Promise<AboutState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const year = String(formData.get("year") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  const sort_order = Math.round(Number(formData.get("sort_order") ?? 0));
  const published = formData.get("published") === "on";

  if (!year || year.length > 20) return { error: "Enter a year (up to 20 characters)." };
  if (!title || title.length > 120) return { error: "Enter a title (up to 120 characters)." };
  if (text.length > 500) return { error: "The description must be under 500 characters." };
  if (!Number.isFinite(sort_order)) return { error: "Order must be a number." };

  const values = { year, title, text, sort_order, published };

  if (id) {
    if (!UUID.test(id)) return { error: "Invalid milestone." };
    const { error } = await supabase.from("milestones").update(values).eq("id", id);
    if (error) return { error: "Could not save the milestone." };
  } else {
    const { error } = await supabase.from("milestones").insert(values);
    if (error) return { error: "Could not add the milestone." };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about");
  return { ok: true };
}

export async function deleteMilestone(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("milestones").delete().eq("id", id);
  revalidatePath("/about");
  revalidatePath("/admin/about");
}