import { createPublicClient } from "./supabase/public";

export async function getAbout() {
  const supabase = createPublicClient();

  const [about, milestones] = await Promise.all([
    supabase.from("about_page").select("hero_text, body").eq("id", 1).maybeSingle(),
    supabase
      .from("milestones")
      .select("id, year, title, text")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  return {
    about: {
      heroText: about.data?.hero_text ?? "",
      body: about.data?.body ?? "",
    },
    milestones: milestones.data ?? [],
  };
}