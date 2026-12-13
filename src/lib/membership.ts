import { createPublicClient } from "./supabase/public";

export async function getTiers() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("membership_tiers")
    .select("id, name, price_text, benefits, is_sample")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  return (data ?? []).map((t) => ({
    id: t.id as string,
    name: t.name as string,
    price: t.price_text as string,
    sample: t.is_sample as boolean,
    benefits: String(t.benefits)
      .split("\n")
      .map((b: string) => b.trim())
      .filter(Boolean),
  }));
}