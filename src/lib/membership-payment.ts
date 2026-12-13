import { createPublicClient } from "./supabase/public";

export async function getPaymentDetails() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("membership_payment_settings")
    .select("is_sample, account_name, bank_name, account_number, instructions")
    .eq("id", 1)
    .eq("enabled", true)
    .maybeSingle();

  if (!data) return null;

  return {
    isSample: data.is_sample,
    accountName: data.account_name,
    bankName: data.bank_name,
    accountNumber: data.account_number,
    instructions: data.instructions,
  };
}