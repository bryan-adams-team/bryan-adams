import { Suspense } from "react";
import { connection } from "next/server";
import { getPublicContact } from "@/lib/contact";
import { getContent } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import PlatformIcon from "@/components/PlatformIcon";

async function ContactContent() {
  await connection();
  const [c, t] = await Promise.all([getPublicContact(), getContent()]);

  if (!c.emailEnabled && c.platforms.length === 0) {
    return (
      <div className="shows-empty">
        <h3>{t("contact_empty_title")}</h3>
        <p>{t("contact_empty_text")}</p>
      </div>
    );
  }

  return (
    <div className="contact-grid">
      {c.emailEnabled && (
        <div>
          <h2>{t("contact_form_heading")}</h2>
          {c.intro && <p className="contact-intro">{c.intro}</p>}

          <ContactForm
            labels={{
              name: t("cf_name"),
              email: t("cf_email"),
              message: t("cf_message"),
              send: t("cf_send"),
              sending: t("cf_sending"),
              thanksTitle: t("cf_thanks_title"),
              thanksText: t("cf_thanks_text"),
            }}
          />

          {c.displayEmail && (
            <p className="contact-intro">
              {t("cf_write_to")}{" "}
              <a href={`mailto:${c.displayEmail}`} className="story-link">
                {c.displayEmail}
              </a>
            </p>
          )}
        </div>
      )}

      {c.platforms.length > 0 && (
        <div>
          <h2>{t("contact_platforms_heading")}</h2>
          <ul className="contact-platforms">
            {c.platforms.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  <PlatformIcon name={p.name} url={p.url} />
                  <span>{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="contact-intro">{t("contact_disclaimer")}</p>
        </div>
      )}
    </div>
  );
}

export default function ContactSection() {
  return (
    <section className="contact-section">
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <ContactContent />
      </Suspense>
    </section>
  );
}