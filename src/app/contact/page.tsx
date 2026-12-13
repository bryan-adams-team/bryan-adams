import type { Metadata } from "next";
import ContentHero from "@/components/ui/ContentHero";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact | Bryan Adams Fan Experience",
  description: "Get in touch with the independent fan team.",
};

export default function ContactPage() {
  return (
    <>
      <ContentHero slot="contact" titleKey="contact_title" textKey="contact_intro" />
      <ContactSection />
    </>
  );
}