import { Suspense } from "react";
import { connection } from "next/server";
import PageBackground from "./PageBackground";
import { getSlotImages } from "@/lib/site-images";
import { BG_SLOTS } from "@/lib/image-slots";

async function Loaded() {
  await connection();
  const all = await getSlotImages([...BG_SLOTS]);

  const images: Record<string, { url: string; focus: number }> = {};
  for (const [key, value] of Object.entries(all)) {
    images[key] = { url: value.url, focus: value.focus };
  }

  return <PageBackground images={images} />;
}

export default function PageBackgroundShell() {
  return (
    <Suspense fallback={null}>
      <Loaded />
    </Suspense>
  );
}