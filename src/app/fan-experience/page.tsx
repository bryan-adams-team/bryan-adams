import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import FanExperienceSection from "@/components/sections/FanExperienceSection";

export const metadata: Metadata = {
  title: "Fan Experience | Bryan Adams Fan Experience",
  description: "Independent fan community features: membership, enquiries, gifts and charity.",
};

export default function FanExperiencePage() {
  return (
    <>
      <ContentHero slot="fan" titleKey="fan_title" textKey="fan_intro" />
      <FanExperienceSection />
    </>
  );
}