import { createPublicClient } from "./supabase/public";
import { FIELDS, type ContentKey } from "./content-defaults";

// Returns a function: t("hero_1_title") gives the edited text, or the original if none.
export async function getContent() {
  const supabase = createPublicClient();
  const { data } = await supabase.from("site_content").select("key, value");

  const map = new Map<string, string>(FIELDS.map((f) => [f.key, f.value]));
  data?.forEach((row) => {
    if (map.has(row.key) && row.value.trim()) map.set(row.key, row.value);
  });

  return (key: ContentKey) => map.get(key) ?? "";
}