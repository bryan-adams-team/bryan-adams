"use server";

import { createPublicClient } from "@/lib/supabase/public";

export type ReviewState = { error?: string; ok?: boolean };

export async function submitReview(
  _prev: ReviewState,
  formData: FormData
): Promise<ReviewState> {
  // Hidden field that only bots fill in
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const name = String(formData.get("name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const rating = Math.round(Number(formData.get("rating")));

  if (!name || name.length > 80) return { error: "Please enter your name (up to 80 characters)." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Please choose a rating from 1 to 5." };
  }
  if (body.length < 10) return { error: "Please write at least 10 characters." };
  if (body.length > 1000) return { error: "Your review must be under 1000 characters." };

  const supabase = createPublicClient();
  const { error } = await supabase.from("reviews").insert({ name, rating, body });

  if (error) {
    console.error("Could not save review:", error.message);
    return { error: "Your review could not be sent. Please try again later." };
  }

  return { ok: true };
}