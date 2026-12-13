import { Suspense } from "react";
import { connection } from "next/server";
import { getUpcomingShows } from "@/lib/shows";
import { getPaymentDetails } from "@/lib/membership-payment";
import { getContent } from "@/lib/content";
import ShowTickets, { type TicketLabels } from "@/components/ShowTickets";

const OFFICIAL_URL = "https://www.bryanadams.com";

function dateParts(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  const opts = { timeZone: "UTC" } as const;
  return {
    day: d.toLocaleDateString("en-GB", { ...opts, day: "numeric" }),
    month: d.toLocaleDateString("en-GB", { ...opts, month: "short" }),
    year: d.toLocaleDateString("en-GB", { ...opts, year: "numeric" }),
  };
}

async function ShowsBlock() {
  await connection();
  const [upcoming, details, t] = await Promise.all([
    getUpcomingShows(),
    getPaymentDetails(),
    getContent(),
  ]);

  const labels: TicketLabels = {
    buy: t("shows_buy"),
    soldOut: t("shows_sold_out"),
    title: t("tk_title"),
    hereTitle: t("tk_here"),
    hereNote: t("tk_here_note"),
    externalPrefix: t("tk_external"),
    externalDefault: t("tk_external_default"),
    externalNote: t("tk_external_note"),
    qty: t("tk_qty"),
    back: t("tk_back"),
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
      <div className="shows-heading">
        <div>
          <h2>{t("shows_heading")}</h2>
          <p>{t("shows_subtext")}</p>
        </div>
        <a className="shows-link" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
          {t("shows_official_label")}
        </a>
      </div>

      {upcoming.length === 0 ? (
        <div className="shows-empty">
          <h3>{t("shows_empty_title")}</h3>
          <p>{t("shows_empty_text")}</p>
        </div>
      ) : (
        <ul className="show-list">
          {upcoming.map((s) => {
            const p = dateParts(s.date);
            const when = `${p.day} ${p.month} ${p.year}`;

            return (
              <li key={s.id}>
                <ShowTickets
                  show={{
                    id: s.id,
                    venue: s.venue,
                    city: s.city,
                    country: s.country,
                    soldOut: Boolean(s.soldOut),
                    ticketUrl: s.ticketUrl,
                    ticketSource: s.ticketSource,
                    ownTickets: Boolean(s.ownTickets),
                    ownPrice: s.ownPrice,
                  }}
                  when={when}
                  details={details}
                  labels={labels}
                >
                  <div className="show-date">
                    <span className="show-day">{p.day}</span>
                    <span className="show-month">
                      {p.month} {p.year}
                    </span>
                  </div>
                  <div className="show-info">
                    <p className="show-venue">{s.venue}</p>
                    <p className="show-place">
                      {s.city}, {s.country}
                    </p>
                  </div>
                </ShowTickets>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function ShowsSection() {
  return (
    <section className="shows-section" id="shows">
      <Suspense
        fallback={
          <div className="shows-empty">
            <p>Loading shows…</p>
          </div>
        }
      >
        <ShowsBlock />
      </Suspense>
    </section>
  );
}