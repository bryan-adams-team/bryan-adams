import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import ContentHero from "@/components/ui/ContentHero";
import StatusForm from "@/components/StatusForm";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Payment status | Bryan Adams Fan Experience",
  robots: { index: false, follow: false },
};

async function Loaded() {
  await connection();
  const t = await getContent();
  return (
    <section className="rev-section">
      <StatusForm
        labels={{
          reference: t("status_ref_label"),
          email: t("status_email_label"),
          check: t("status_check"),
          pending: t("status_pending"),
          rejected: t("status_rejected"),
          notFound: t("status_notfound"),
        }}
      />
    </section>
  );
}

export default function StatusPage() {
  return (
    <>
      <ContentHero slot="membership" titleKey="status_title" textKey="status_intro" />
      <Suspense fallback={null}>
        <Loaded />
      </Suspense>
    </>
  );
}