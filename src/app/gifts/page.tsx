import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import GiftsSection from "@/components/sections/GiftsSection";

export const metadata: Metadata = {
  title: "Gifts | Bryan Adams Fan Experience",
  description: "Gift ideas for fans of Bryan Adams from the independent fan community.",
};

export default function GiftsPage() {
  return (
    <>
      <ContentHero slot="gifts" titleKey="gifts_title" textKey="gifts_intro" />
      <GiftsSection />
    </>
  );
}