import { Suspense } from "react";
import { connection } from "next/server";

import {
  FaBuildingColumns,
  FaBitcoin,
  FaEthereum,
  FaCoins,
  FaDollarSign,
} from "react-icons/fa6";
import { getDonations } from "@/lib/donations";
import { getContent } from "@/lib/content";
import CopyButton from "@/components/CopyButton";

type Method = Awaited<ReturnType<typeof getDonations>>["methods"][number];

function iconFor(m: Method) {
  const key = `${m.name} ${m.network}`.toLowerCase();
  if (m.kind === "bank") return FaBuildingColumns;
  if (key.includes("bitcoin") || key.includes("btc")) return FaBitcoin;
  if (key.includes("ethereum") || key.includes("eth")) return FaEthereum;
  if (key.includes("usdt") || key.includes("tether")) return FaDollarSign;
  return FaCoins;
}

function detailsFor(m: Method): [string, string][] {
  const rows: [string, string][] =
    m.kind === "bank"
      ? [
          ["Account name", m.account_name],
          ["Bank", m.bank_name],
          ["Account number", m.account_number],
        ]
      : [
          ["Network", m.network],
          ["Wallet address", m.wallet_address],
        ];
  return rows.filter(([, v]) => v);
}

async function DonateContent() {
  await connection();
  const [d, t] = await Promise.all([getDonations(), getContent()]);

  return (
    <div className="don-wrap">
      <div className="don-intro">
        <h2>{d.title}</h2>
        {d.text && <p>{d.text}</p>}
        {d.notice && <p className="don-notice">{d.notice}</p>}
      </div>

      {d.methods.length === 0 ? (
        <div className="shows-empty">
          <h3>{t("donate_empty_title")}</h3>
          <p>{t("donate_empty_text")}</p>
        </div>
      ) : (
        <div className="don-grid">
          {d.methods.map((m) => {
            const Icon = iconFor(m);
            return (
              <article key={m.id} className="don-card">
                <div className="don-icon" aria-hidden="true">
                  <Icon />
                </div>
                <h3>{m.name}</h3>

                {m.is_sample && (
                  <p className="don-sample" role="alert">
                    {t("donate_sample_warning")}
                  </p>
                )}
                {m.instructions && <p className="don-text">{m.instructions}</p>}

                <div className="don-rows">
                  {detailsFor(m).map(([label, value]) => (
                    <div key={label} className="don-row">
                      <div className="don-row-text">
                        <span className="don-label">{label}</span>
                        <span className="don-value">{value}</span>
                      </div>
                      <CopyButton value={value} ariaLabel={`Copy ${label.toLowerCase()}`} />
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function DonateSection() {
  return (
    <section className="don-section">
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <DonateContent />
      </Suspense>
    </section>
  );
}