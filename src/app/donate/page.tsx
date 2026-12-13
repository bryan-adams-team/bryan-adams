import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import DonateSection from "@/components/sections/DonateSection";

export const metadata: Metadata = {
  title: "Donate | Bryan Adams Fan Experience",
  description: "Verified ways to support the independent fan charity campaign.",
};

export default function DonatePage() {
  return (
    <>
      <ContentHero slot="donate" titleKey="donate_title" textKey="donate_intro" />
      <DonateSection />
    </>
  );
}