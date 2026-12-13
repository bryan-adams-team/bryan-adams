"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type ShowFormState = { error?: string };

const UUID = /^[0-9a-f-]{36}$/i;

function readForm(formData: FormData) {
  return {
    date: String(formData.get("date") ?? ""),
    venue: String(formData.get("venue") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    country: String(formData.get("country") ?? "").trim(),
    ticket_url: String(formData.get("ticket_url") ?? "").trim(),
    ticket_source: String(formData.get("ticket_source") ?? "").trim(),
    own_tickets: formData.get("own_tickets") === "on",
    own_price_text: String(formData.get("own_price_text") ?? "").trim(),
    sold_out: formData.get("sold_out") === "on",
    published: formData.get("published") === "on",
  };
}

function validate(v: ReturnType<typeof readForm>): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) return "Choose a valid date.";
  if (!v.venue || !v.city || !v.country) return "Venue, city and country are required.";
  if (v.venue.length > 120 || v.city.length > 120 || v.country.length > 120) {
    return "Each field must be under 120 characters.";
  }
  if (v.ticket_source.length > 60) return "The seller name must be under 60 characters.";
  if (v.own_price_text.length > 60) return "The price line must be under 60 characters.";
  if (v.own_tickets && !v.own_price_text) {
    return "Add a price line before selling tickets on this site.";
  }
  if (v.ticket_url) {
    if (v.ticket_url.length > 500) return "The ticket link is too long.";
    try {
      const u = new URL(v.ticket_url);
      if (u.protocol !== "https:") return "The ticket link must start with https://";
    } catch {
      return "Enter a full ticket link starting with https://";
    }
  }
  return null;
}

function refreshPublicPages() {
  revalidatePath("/");
  revalidatePath("/shows");
  revalidatePath("/admin/shows");
}

export async function createShow(
  _prev: ShowFormState,
  formData: FormData
): Promise<ShowFormState> {
  const { supabase } = await requireAdmin();
  const values = readForm(formData);

  const problem = validate(values);
  if (problem) return { error: problem };

  const { error } = await supabase.from("shows").insert(values);
  if (error) return { error: "Could not save the show. Please try again." };

  refreshPublicPages();
  redirect("/admin/shows");
}

export async function updateShow(
  id: string,
  _prev: ShowFormState,
  formData: FormData
): Promise<ShowFormState> {
  const { supabase } = await requireAdmin();
  if (!UUID.test(id)) return { error: "Invalid show." };

  const values = readForm(formData);
  const problem = validate(values);
  if (problem) return { error: problem };

  const { error } = await supabase.from("shows").update(values).eq("id", id);
  if (error) return { error: "Could not save the show. Please try again." };

  refreshPublicPages();
  redirect("/admin/shows");
}

export async function deleteShow(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("shows").delete().eq("id", id);
  refreshPublicPages();
}