import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import CommunitySection from "@/components/sections/CommunitySection";

export const metadata: Metadata = {
  title: "Join the community | Bryan Adams Fan Experience",
  description: "Join the independent fan-run community.",
};

export default function CommunityPage() {
  return (
    <>
      <ContentHero slot="contact" titleKey="community_title" textKey="community_intro" />
      <CommunitySection />
    </>
  );
}