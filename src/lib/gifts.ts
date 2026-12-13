import { createPublicClient } from "./supabase/public";
import { imageUrl } from "./image-slots";

export type PublicGift = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string | null;
  sample: boolean;
};

export type GiftGroup = { id: string; name: string; gifts: PublicGift[] };

export async function getGiftGroups(): Promise<GiftGroup[]> {
  const supabase = createPublicClient();

  const [cats, gifts] = await Promise.all([
    supabase
      .from("gift_categories")
      .select("id, name")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("gifts")
      .select("id, category_id, name, description, price_text, image_path, is_sample")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  const toGift = (g: NonNullable<typeof gifts.data>[number]): PublicGift => ({
    id: g.id,
    name: g.name,
    description: g.description,
    price: g.price_text,
    image: g.image_path ? imageUrl(g.image_path) : null,
    sample: g.is_sample,
  });

  const all = gifts.data ?? [];
  const groups: GiftGroup[] = (cats.data ?? [])
    .map((c) => ({
      id: c.id,
      name: c.name,
      gifts: all.filter((g) => g.category_id === c.id).map(toGift),
    }))
    .filter((g) => g.gifts.length > 0);

  const known = new Set((cats.data ?? []).map((c) => c.id));
  const loose = all.filter((g) => !g.category_id || !known.has(g.category_id)).map(toGift);
  if (loose.length > 0) groups.push({ id: "none", name: "", gifts: loose });

  return groups;
}