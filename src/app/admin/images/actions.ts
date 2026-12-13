"use server";

import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { isSlotKey } from "@/lib/image-slots";

export type ImageFormState = { error?: string; ok?: boolean };

const MAX_INPUT = 8 * 1024 * 1024; // 8 MB before compression
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export async function saveSiteImage(
  _prev: ImageFormState,
  formData: FormData
): Promise<ImageFormState> {
  const { supabase } = await requireAdmin();

  const slot = String(formData.get("slot") ?? "");
  const focusRaw = Number(formData.get("focus"));
  const focus = [0, 50, 100].includes(focusRaw) ? focusRaw : 50;
  const permission = formData.get("permission") === "on";
  const file = formData.get("file");

  if (!isSlotKey(slot)) return { error: "Unknown image slot." };

  const hasFile = file instanceof File && file.size > 0;

  const { data: old } = await supabase
    .from("site_images")
    .select("path")
    .eq("slot", slot)
    .maybeSingle();

  // Only change description and credit when those fields were shown
  const details: { alt?: string; credit?: string } = {};
  if (formData.has("alt")) details.alt = String(formData.get("alt") ?? "").trim();
  if (formData.has("credit")) details.credit = String(formData.get("credit") ?? "").trim();

  // No new file: update focus, description and credit only
  if (!hasFile) {
    if (!old) return { error: "Choose an image file." };

    const { error } = await supabase
      .from("site_images")
      .update({ ...details, focus_y: focus, updated_at: new Date().toISOString() })
      .eq("slot", slot);

    if (error) return { error: "Could not save the changes." };

    revalidatePath("/", "layout");
    return { ok: true };
  }

  if (!ALLOWED.includes(file.type)) return { error: "Use a JPG, PNG or WebP image." };
  if (file.size > MAX_INPUT) return { error: "Image is larger than 8 MB." };
  if (!permission) return { error: "Confirm you have permission to use this photo." };

  // Shrink the photo: max 2000px wide, WebP. This keeps Supabase egress low.
  let compressed: Buffer;
  try {
    compressed = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 2000, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    return { error: "Could not read that image. Try another file." };
  }

  const newPath = `${slot}-${Date.now()}.webp`;

  const { error: uploadError } = await supabase.storage
    .from("site-images")
    .upload(newPath, compressed, {
      contentType: "image/webp",
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) return { error: "Upload failed. Please try again." };

  const { error: dbError } = await supabase.from("site_images").upsert({
    slot,
    path: newPath,
    alt: details.alt ?? "",
    credit: details.credit ?? "",
    focus_y: focus,
    updated_at: new Date().toISOString(),
  });

  if (dbError) {
    await supabase.storage.from("site-images").remove([newPath]);
    return { error: "Could not save the image details." };
  }

  if (old?.path) {
    await supabase.storage.from("site-images").remove([old.path]);
  }

  revalidatePath("/", "layout");
  return { ok: true };
}

export async function removeSiteImage(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const slot = String(formData.get("slot") ?? "");
  if (!isSlotKey(slot)) return;

  const { data } = await supabase
    .from("site_images")
    .select("path")
    .eq("slot", slot)
    .maybeSingle();
  if (!data) return;

  await supabase.from("site_images").delete().eq("slot", slot);
  await supabase.storage.from("site-images").remove([data.path]);

  revalidatePath("/", "layout");
}