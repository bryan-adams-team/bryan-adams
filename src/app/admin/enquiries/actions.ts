"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

const UUID = /^[0-9a-f-]{36}$/i;

export async function setRead(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const read = formData.get("read") === "true";
  if (!UUID.test(id)) return;

  await supabase.from("enquiries").update({ read }).eq("id", id);
  revalidatePath("/admin/enquiries");
}

export async function deleteEnquiry(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  await supabase.from("enquiries").delete().eq("id", id);
  revalidatePath("/admin/enquiries");
}