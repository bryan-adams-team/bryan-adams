import { createPublicClient } from "./supabase/public";

export async function getPublicContact() {
  const supabase = createPublicClient();

  const [settings, platforms] = await Promise.all([
    supabase
      .from("contact_settings")
      .select("email_enabled, display_email, intro")
      .eq("id", 1)
      .maybeSingle(),
    supabase
      .from("contact_platforms")
      .select("id, name, url")
      .eq("enabled", true)
      .order("created_at"),
  ]);

  return {
    emailEnabled: settings.data?.email_enabled ?? false,
    displayEmail: settings.data?.display_email ?? "",
    intro: settings.data?.intro ?? "",
    platforms: platforms.data ?? [],
  };
}