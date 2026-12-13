import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getContent } from "@/lib/content";

async function StoryContent() {
  await connection();
  const t = await getContent();

  const facts = [
    { value: t("fact_1_value"), label: t("fact_1_label") },
    { value: t("fact_2_value"), label: t("fact_2_label") },
    { value: t("fact_3_value"), label: t("fact_3_label") },
  ];

  return (
    <>
      <div className="story-inner">
        <h2>{t("story_title")}</h2>

        <div className="story-content">
          <p>{t("story_p1")}</p>
          <p>{t("story_p2")}</p>
          <Link href="/about" className="story-link">
            {t("story_link")}
          </Link>
        </div>
      </div>

      <dl className="story-facts">
        {facts.map((fact, i) => (
          <div key={i} className="story-fact">
            <dt>{fact.value}</dt>
            <dd>{fact.label}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function StorySection() {
  return (
    <section className="story-section" id="story">
      <Suspense fallback={null}>
        <StoryContent />
      </Suspense>
    </section>
  );
}