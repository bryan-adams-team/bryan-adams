import { createPublicClient } from "./supabase/public";

export async function getApprovedReviews() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("reviews")
    .select("id, name, rating, body, is_sample, created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  return data ?? [];
}