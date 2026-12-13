import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { getSlotImages } from "@/lib/site-images";
import { getContent } from "@/lib/content";

const KEYS = ["gallery_1", "gallery_2", "gallery_3", "gallery_4", "gallery_5", "gallery_6"];

async function GalleryContent() {
  await connection();
  const [images, t] = await Promise.all([getSlotImages(KEYS), getContent()]);

  const items = KEYS.flatMap((key) => (images[key] ? [{ key, img: images[key] }] : []));
  if (items.length === 0) return null;

  return (
    <>
      <div className="gal-head">
        <h2>{t("gallery_heading")}</h2>
        <p>{t("gallery_text")}</p>
      </div>

      <div className="gal-grid">
        {items.map(({ key, img }, i) => (
          <figure key={key} className={i === 0 ? "gal-item gal-big" : "gal-item"}>
            <Image
              src={img.url}
              alt={img.alt}
              fill
              quality={75}
              sizes="(max-width: 850px) 100vw, 40vw"
              style={{ objectFit: "cover", objectPosition: `50% ${img.focus}%` }}
            />
            {img.credit && <figcaption>{img.credit}</figcaption>}
          </figure>
        ))}
      </div>
    </>
  );
}

export default function HomeGallery() {
  return (
    <section className="gal-section">
      <Suspense fallback={null}>
        <GalleryContent />
      </Suspense>
    </section>
  );
}