import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGiftGroups } from "@/lib/gifts";
import { getContent } from "@/lib/content";

async function GiftsContent() {
  await connection();
  const [groups, t] = await Promise.all([getGiftGroups(), getContent()]);

  if (groups.length === 0) {
    return (
      <div className="shows-empty">
        <h3>{t("gifts_empty_title")}</h3>
        <p>{t("gifts_empty_text")}</p>
      </div>
    );
  }

  return (
    <>
      {groups.map((group) => (
        <div key={group.id} className="gift-group">
          <h2>{group.name || t("gifts_other")}</h2>
          <div className="gift-grid">
            {group.gifts.map((g) => (
              <article key={g.id} className="gift-card">
                <div className="gift-photo">
                  {g.image ? (
                    <Image
                      src={g.image}
                      alt={g.name}
                      fill
                      quality={75}
                      sizes="(max-width: 700px) 100vw, 30vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <span className="gift-noimg" aria-hidden="true" />
                  )}
                </div>
                <div className="gift-body">
                  <h3>{g.name}</h3>
                  {g.price && <p className="gift-price">{g.price}</p>}
                  {g.sample && <p className="mem-sample">{t("gifts_sample_label")}</p>}
                  {g.description && <p className="gift-desc">{g.description}</p>}
                  <Link href="/contact" className="hero-secondary gift-cta">
                    {t("gifts_cta")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export default function GiftsSection() {
  return (
    <section className="gift-section">
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <GiftsContent />
      </Suspense>
    </section>
  );
}