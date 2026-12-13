"use server";

import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export type GiftState = { error?: string; ok?: boolean };

const UUID = /^[0-9a-f-]{36}$/i;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_INPUT = 8 * 1024 * 1024;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function refresh() {
  revalidatePath("/gifts");
  revalidatePath("/admin/gifts");
}

export async function saveCategory(_prev: GiftState, formData: FormData): Promise<GiftState> {
  const { supabase } = await requireAdmin();

  const id = text(formData, "id");
  const name = text(formData, "name");
  const sort_order = Math.round(Number(formData.get("sort_order") ?? 0));

  if (!name || name.length > 60) return { error: "Enter a category name (up to 60 characters)." };
  if (!Number.isFinite(sort_order)) return { error: "Order must be a number." };

  if (id) {
    if (!UUID.test(id)) return { error: "Invalid category." };
    const { error } = await supabase.from("gift_categories").update({ name, sort_order }).eq("id", id);
    if (error) return { error: "Could not save the category." };
  } else {
    const { error } = await supabase.from("gift_categories").insert({ name, sort_order });
    if (error) return { error: "Could not add the category." };
  }

  refresh();
  return { ok: true };
}

export async function deleteCategory(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!UUID.test(id)) return;

  await supabase.from("gift_categories").delete().eq("id", id);
  refresh();
}

export async function saveGift(_prev: GiftState, formData: FormData): Promise<GiftState> {
  const { supabase } = await requireAdmin();

  const id = text(formData, "id");
  const categoryRaw = text(formData, "category_id");
  const name = text(formData, "name");
  const description = text(formData, "description");
  const price_text = text(formData, "price_text");
  const sort_order = Math.round(Number(formData.get("sort_order") ?? 0));
  const published = formData.get("published") === "on";
  const is_sample = formData.get("is_sample") === "on";
  const removeImage = formData.get("remove_image") === "on";
  const permission = formData.get("permission") === "on";
  const file = formData.get("file");

  if (id && !UUID.test(id)) return { error: "Invalid gift." };
  const category_id = UUID.test(categoryRaw) ? categoryRaw : null;

  if (!name || name.length > 80) return { error: "Enter a gift name (up to 80 characters)." };
  if (description.length > 1000) return { error: "The description must be under 1000 characters." };
  if (price_text.length > 60) return { error: "The price line must be under 60 characters." };
  if (!Number.isFinite(sort_order)) return { error: "Order must be a number." };

  const hasFile = file instanceof File && file.size > 0;

  let newPath: string | null = null;
  if (hasFile) {
    if (!ALLOWED.includes(file.type)) return { error: "Use a JPG, PNG or WebP image." };
    if (file.size > MAX_INPUT) return { error: "Image is larger than 8 MB." };
    if (!permission) return { error: "Confirm you have permission to use this photo." };

    let compressed: Buffer;
    try {
      compressed = await sharp(Buffer.from(await file.arrayBuffer()))
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
    } catch {
      return { error: "Could not read that image. Try another file." };
    }

    newPath = `gift-${Date.now()}.webp`;
    const { error: uploadError } = await supabase.storage
      .from("site-images")
      .upload(newPath, compressed, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: false,
      });
    if (uploadError) return { error: "Upload failed. Please try again." };
  }

  let oldPath = "";
  if (id) {
    const { data: old } = await supabase.from("gifts").select("image_path").eq("id", id).maybeSingle();
    oldPath = old?.image_path ?? "";
  }

  const values: Record<string, unknown> = {
    category_id,
    name,
    description,
    price_text,
    sort_order,
    published,
    is_sample,
  };
  if (newPath) values.image_path = newPath;
  else if (removeImage) values.image_path = "";

  const result = id
    ? await supabase.from("gifts").update(values).eq("id", id)
    : await supabase.from("gifts").insert(values);

  if (result.error) {
    if (newPath) await supabase.storage.from("site-images").remove([newPath]);
    return { error: "Could not save the gift." };
  }

  if (oldPath && (newPath || removeImage)) {
    await supabase.storage.from("site-images").remove([oldPath]);
  }

  refresh();
  return { ok: true };
}

export async function deleteGift(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!UUID.test(id)) return;

  const { data } = await supabase.from("gifts").select("image_path").eq("id", id).maybeSingle();
  await supabase.from("gifts").delete().eq("id", id);
  if (data?.image_path) {
    await supabase.storage.from("site-images").remove([data.image_path]);
  }

  refresh();
}