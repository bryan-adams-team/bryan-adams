import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import ReviewsSection from "@/components/sections/ReviewsSection";

export const metadata: Metadata = {
  title: "Reviews | Bryan Adams Fan Experience",
  description: "Reviews from members of the independent fan community.",
};

export default function ReviewsPage() {
  return (
    <>
      <ContentHero slot="reviews" titleKey="reviews_title" textKey="reviews_intro" />
      <ReviewsSection />
    </>
  );
}