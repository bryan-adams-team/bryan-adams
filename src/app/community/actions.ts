"use server";

import { createPublicClient } from "@/lib/supabase/public";

export type JoinState = { error?: string; ok?: boolean; name?: string; word?: string };

export async function joinCommunity(_prev: JoinState, formData: FormData): Promise<JoinState> {
  // Hidden field that only bots fill in
  if (String(formData.get("website") ?? "") !== "") return { ok: true, name: "", word: "" };

  const name = String(formData.get("name") ?? "").trim();
  const word = String(formData.get("word") ?? "").trim();

  if (!name || name.length > 80) return { error: "Please enter your name (up to 80 characters)." };
  if (word.length < 3 || word.length > 40) {
    return { error: "Your word must be between 3 and 40 characters." };
  }

  const supabase = createPublicClient();
  const { error } = await supabase.from("community_requests").insert({ name, word });

  if (error) {
    console.error("Could not save community request:", error.message);
    return { error: "Could not save. Please try again later." };
  }

  return { ok: true, name, word };
}