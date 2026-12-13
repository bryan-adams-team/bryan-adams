"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

const UUID = /^[0-9a-f-]{36}$/i;

export async function setCommunityStatus(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID.test(id) || !["new", "added"].includes(status)) return;

  await supabase.from("community_requests").update({ status }).eq("id", id);
  revalidatePath("/admin/community");
}

export async function deleteCommunityRequest(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("community_requests").delete().eq("id", id);
  revalidatePath("/admin/community");
}