import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import ShowsSection from "@/components/sections/ShowsSection";

export const metadata: Metadata = {
  title: "Shows | Bryan Adams Fan Experience",
  description: "Confirmed Bryan Adams tour dates and venues.",
};

export default function ShowsPage() {
  return (
    <>
      <ContentHero slot="shows" titleKey="shows_title" textKey="shows_intro" />
      <ShowsSection />
    </>
  );
}