import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTiers } from "@/lib/membership";
import { getPaymentDetails } from "@/lib/membership-payment";
import { getContent } from "@/lib/content";
import MembershipCarousel from "./MembershipCarousel";
import PayButton, { type PayLabels } from "@/components/PayButton";

async function Loaded() {
  await connection();
  const [tiers, details, t] = await Promise.all([getTiers(), getPaymentDetails(), getContent()]);

  if (tiers.length === 0) {
    return (
      <section className="mem-list">
        <div className="shows-empty">
          <h3>{t("membership_empty_title")}</h3>
          <p>{t("membership_empty_text")}</p>
        </div>
      </section>
    );
  }

  const labels: PayLabels = {
    payNow: t("membership_cta"),
    title: t("pay_title"),
    sendTo: t("pay_send_to"),
    accountName: t("pay_label_account"),
    bank: t("pay_label_bank"),
    accountNumber: t("pay_label_number"),
    sampleWarning: t("pay_sample_warning"),
    name: t("pay_name"),
    email: t("pay_email"),
    proof: t("pay_proof_label"),
    submit: t("pay_submit"),
    sending: t("pay_sending"),
    close: t("pay_close"),
    doneTitle: t("pay_done_title"),
    doneText: t("pay_done_text"),
    statusLink: t("pay_status_link"),
  };

  return (
    <>
      {/* The 3D carousel needs at least 3 cards to look right */}
      {tiers.length >= 3 && (
        <MembershipCarousel
          tiers={tiers.map((x) => ({ id: x.id, name: x.name, price: x.price, sample: x.sample }))}
        />
      )}

      <section className="mem-list">
        <h2>{t("membership_list_heading")}</h2>
        <div className="mem-grid">
          {tiers.map((tier) => (
            <article key={tier.id} className="mem-card">
              <h3>{tier.name}</h3>
              {tier.price && <p className="mem-price">{tier.price}</p>}
              {tier.sample && <p className="mem-sample">{t("membership_sample_label")}</p>}
              {tier.benefits.length > 0 && (
                <ul className="mem-benefits">
                  {tier.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {details ? (
                <PayButton
                  tier={{ id: tier.id, name: tier.name, price: tier.price }}
                  details={details}
                  labels={labels}
                />
              ) : (
                <Link href="/contact" className="hero-secondary mem-cta">
                  {t("membership_ask_cta")}
                </Link>
              )}
            </article>
          ))}
        </div>

        <p className="mem-status">
          <Link href="/membership/status" className="story-link">
            {t("pay_status_link")}
          </Link>
        </p>
      </section>

      <section className="mem-note">
        <p>{t("membership_note")}</p>
      </section>
    </>
  );
}

export default function MembershipBlock() {
  return (
    <Suspense fallback={null}>
      <Loaded />
    </Suspense>
  );
}