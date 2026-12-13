import { Suspense } from "react";
import { connection } from "next/server";
import { getApprovedReviews } from "@/lib/reviews";
import { getContent } from "@/lib/content";
import ReviewForm from "@/components/ReviewForm";

function stars(n: number) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

async function ReviewsContent() {
  await connection();
  const [reviews, t] = await Promise.all([getApprovedReviews(), getContent()]);

  return (
    <div className="rev-grid">
      <div>
        <h2>{t("reviews_list_heading")}</h2>

        {reviews.length === 0 ? (
          <div className="shows-empty">
            <h3>{t("reviews_empty_title")}</h3>
            <p>{t("reviews_empty_text")}</p>
          </div>
        ) : (
          <ul className="rev-list">
            {reviews.map((r) => (
              <li key={r.id} className="rev-card">
                <p className="rev-stars" aria-label={`${r.rating} out of 5 stars`}>
                  {stars(r.rating)}
                </p>
                <p className="rev-body">{r.body}</p>
                <p className="rev-by">
                  {r.name}
                  {r.is_sample && <span className="rev-sample">{t("reviews_sample_label")}</span>}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2>{t("reviews_form_heading")}</h2>
        <p className="contact-intro">{t("reviews_form_note")}</p>
        <ReviewForm
          labels={{
            name: t("rf_name"),
            rating: t("rf_rating"),
            message: t("rf_message"),
            send: t("rf_send"),
            sending: t("rf_sending"),
            thanksTitle: t("rf_thanks_title"),
            thanksText: t("rf_thanks_text"),
          }}
        />
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="rev-section">
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <ReviewsContent />
      </Suspense>
    </section>
  );
}