import { createPublicClient } from "./supabase/public";
import { imageUrl } from "./image-slots";

export type SlotImage = { url: string; alt: string; credit: string; focus: number };

export async function getSlotImages(slots: string[]) {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("site_images")
    .select("slot, path, alt, credit, focus_y")
    .in("slot", slots);

  const out: Record<string, SlotImage> = {};
  data?.forEach((r) => {
    out[r.slot] = {
      url: imageUrl(r.path),
      alt: r.alt,
      credit: r.credit,
      focus: r.focus_y,
    };
  });
  return out;
}

export async function getSlotImage(slot: string) {
  const all = await getSlotImages([slot]);
  return all[slot] ?? null;
}