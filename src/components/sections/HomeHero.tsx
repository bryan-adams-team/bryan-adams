import { Suspense } from "react";
import { connection } from "next/server";
import Hero, { type HeroSlide } from "./Hero";
import { getContent } from "@/lib/content";
import { getSlotImages } from "@/lib/site-images";

async function Loaded() {
  await connection();
  const [t, imgs] = await Promise.all([
    getContent(),
    getSlotImages(["hero_1", "hero_2", "hero_3"]),
  ]);

  const pick = (key: string): HeroSlide["image"] => {
    const i = imgs[key];
    return i ? { src: i.url, alt: i.alt, credit: i.credit, focus: i.focus } : null;
  };

  const slides: HeroSlide[] = [
    { title: t("hero_1_title"), text: t("hero_1_text"), cta: { label: t("hero_1_cta"), href: "/shows" }, image: pick("hero_1") },
    { title: t("hero_2_title"), text: t("hero_2_text"), cta: { label: t("hero_2_cta"), href: "/shows" }, image: pick("hero_2") },
    { title: t("hero_3_title"), text: t("hero_3_text"), cta: { label: t("hero_3_cta"), href: "/membership" }, image: pick("hero_3") },
  ];

  return <Hero slides={slides} aboutLabel={t("hero_about_label")} note={t("hero_note")} />;
}

export default function HomeHero() {
  return (
    <Suspense fallback={<section className="hero" />}>
      <Loaded />
    </Suspense>
  );
}