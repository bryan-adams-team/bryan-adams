import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import SlotHero from "@/components/ui/SlotHero";
import { getAbout } from "@/lib/about";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About | Bryan Adams Fan Experience",
  description: "A short biography and career milestones of Bryan Adams, written by fans.",
};

async function AboutContent() {
  await connection();
  const [{ about, milestones }, t] = await Promise.all([getAbout(), getContent()]);
  const paragraphs: string[] = String(about.body)
    .split(/\n\s*\n/)
    .map((p: string) => p.trim())
    .filter(Boolean);

  return (
    <>
      <SlotHero slot="about" title={t("about_title")} text={about.heroText || undefined} />

      {paragraphs.length > 0 && (
        <section className="about-section">
          <h2>{t("about_story_heading")}</h2>
          <div className="about-prose">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {milestones.length > 0 && (
        <section className="about-section">
          <h2>{t("about_milestones_heading")}</h2>
          <ol className="timeline">
            {milestones.map((m) => (
              <li key={m.id} className="timeline-item">
                <span className="timeline-year">{m.year}</span>
                <div>
                  <h3>{m.title}</h3>
                  {m.text && <p>{m.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="about-section about-cta">
        <h2>{t("about_cta_title")}</h2>
        <p>{t("about_cta_text")}</p>
        <Link href="/shows" className="hero-primary">
          {t("about_cta_button")}
        </Link>
      </section>
    </>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<section className="page-hero" />}>
      <AboutContent />
    </Suspense>
  );
}