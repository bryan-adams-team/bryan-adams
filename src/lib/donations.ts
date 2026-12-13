import { createPublicClient } from "./supabase/public";

export async function getDonations() {
  const supabase = createPublicClient();

  const [settings, methods] = await Promise.all([
    supabase
      .from("donation_settings")
      .select("campaign_title, campaign_text, notice")
      .eq("id", 1)
      .maybeSingle(),
    supabase
      .from("donation_methods")
      .select(
        "id, kind, name, is_sample, instructions, account_name, bank_name, account_number, network, wallet_address"
      )
      .eq("enabled", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  return {
    title: settings.data?.campaign_title ?? "",
    text: settings.data?.campaign_text ?? "",
    notice: settings.data?.notice ?? "",
    methods: methods.data ?? [],
  };
}