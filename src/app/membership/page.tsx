import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import MembershipBlock from "@/components/sections/MembershipBlock";

export const metadata: Metadata = {
  title: "Membership | Bryan Adams Fan Experience",
  description: "Independent fan membership tiers.",
};

export default function MembershipPage() {
  return (
    <>
      <ContentHero slot="membership" titleKey="membership_title" textKey="membership_intro" />
      <MembershipBlock />
    </>
  );
}