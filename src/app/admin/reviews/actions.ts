"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type ReviewAddState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;
const STATUSES = ["pending", "approved", "rejected"];

export async function setReviewStatus(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID.test(id) || !STATUSES.includes(status)) return;

  await supabase.from("reviews").update({ status }).eq("id", id);
  revalidatePath("/reviews");
  revalidatePath("/admin/reviews");
}

export async function deleteReview(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("reviews").delete().eq("id", id);
  revalidatePath("/reviews");
  revalidatePath("/admin/reviews");
}

export async function addReview(
  _prev: ReviewAddState,
  formData: FormData
): Promise<ReviewAddState> {
  const { supabase } = await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const rating = Math.round(Number(formData.get("rating")));
  const approved = formData.get("approved") === "on";
  const is_sample = formData.get("is_sample") === "on";

  if (!name || name.length > 80) return { error: "Enter a name (up to 80 characters)." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Choose a rating from 1 to 5." };
  }
  if (body.length < 10) return { error: "The review must be at least 10 characters." };
  if (body.length > 1000) return { error: "The review must be under 1000 characters." };

  const { error } = await supabase.from("reviews").insert({
    name,
    rating,
    body,
    status: approved ? "approved" : "pending",
    is_sample,
  });

  if (error) return { error: "Could not add the review." };

  revalidatePath("/reviews");
  revalidatePath("/admin/reviews");
  return { ok: true };
}