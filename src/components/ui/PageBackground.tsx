"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { bgSlotFor } from "@/lib/image-slots";

export type BgImage = { url: string; focus: number };

export default function PageBackground({ images }: { images: Record<string, BgImage> }) {
  const pathname = usePathname();
  const slot = bgSlotFor(pathname);
  const img = slot ? images[slot] : undefined;

  if (!img) return null;

  return (
    <div className="pagebg" aria-hidden="true">
      <Image
        key={img.url}
        src={img.url}
        alt=""
        fill
        priority
        quality={80}
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: `50% ${img.focus}%` }}
      />
      <div className="pagebg-shade" />
    </div>
  );
}