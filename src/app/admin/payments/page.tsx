/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import PaymentSettingsForm from "@/components/admin/PaymentSettingsForm";
import OrderActions from "@/components/admin/OrderActions";

export const metadata: Metadata = {
  title: "Payments",
  robots: { index: false, follow: false },
};

const ORDER = ["pending", "confirmed", "rejected"] as const;
const TITLES: Record<(typeof ORDER)[number], string> = {
  pending: "Waiting for your confirmation",
  confirmed: "Confirmed",
  rejected: "Rejected",
};

async function PaymentsAdmin() {
  const { supabase } = await requireAdmin();

  const [settings, orders] = await Promise.all([
    supabase
      .from("membership_payment_settings")
      .select("enabled, is_sample, account_name, bank_name, account_number, instructions, thanks_message")
      .eq("id", 1)
      .single(),
    supabase
      .from("membership_orders")
      .select("id, reference, tier_name, price_text, name, email, proof_path, status, created_at")
      .order("created_at", { ascending: false }),
  ]);

  const list = orders.data ?? [];
  const signed = list.length
    ? await supabase.storage
        .from("payment-proofs")
        .createSignedUrls(list.map((o) => o.proof_path), 600)
    : { data: [] as { path: string | null; signedUrl: string }[] };

  const urlFor = new Map<string, string>();
  const signedList: { path: string | null; signedUrl: string | null }[] = signed.data ?? [];
  signedList.forEach((s) => {
    if (s.path && s.signedUrl) urlFor.set(s.path, s.signedUrl);
  });
  const s = settings.data;

  return (
    <>
      <div className="img-slot" style={{ marginBottom: 28 }}>
        <h2>Payment details</h2>
        <PaymentSettingsForm
          enabled={s?.enabled ?? false}
          isSample={s?.is_sample ?? true}
          accountName={s?.account_name ?? ""}
          bankName={s?.bank_name ?? ""}
          accountNumber={s?.account_number ?? ""}
          instructions={s?.instructions ?? ""}
          thanks={s?.thanks_message ?? ""}
        />
      </div>

      {ORDER.map((status) => {
        const items = list.filter((o) => o.status === status);
        return (
          <div key={status}>
            <h2 className="admin-sub">
              {TITLES[status]} ({items.length})
            </h2>
            {items.length === 0 ? (
              <p className="admin-loading">Nothing here.</p>
            ) : (
              <ul className="enq-list">
                {items.map((o) => (
                  <li key={o.id} className={status === "pending" ? "enq enq-new" : "enq"}>
                    <div className="enq-head">
                      <div>
                        <strong>{o.name}</strong>{" "}
                        <a href={`mailto:${o.email}`} className="admin-link">
                          {o.email}
                        </a>
                      </div>
                      <span className="enq-date">
                        {new Date(o.created_at).toLocaleString("en-GB", { timeZone: "UTC" })} UTC
                      </span>
                    </div>
                    <p className="enq-message">
                      {o.tier_name}
                      {o.price_text ? ` · ${o.price_text}` : ""}
                      {"\n"}Reference: {o.reference}
                    </p>
                    {urlFor.get(o.proof_path) && (
                      <a href={urlFor.get(o.proof_path)} target="_blank" rel="noopener noreferrer">
                        <img src={urlFor.get(o.proof_path)} alt={`Proof of payment from ${o.name}`} className="proof-img" />
                      </a>
                    )}
                    <OrderActions id={o.id} status={o.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </>
  );
}

export default function AdminPaymentsPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Payments</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <PaymentsAdmin />
      </Suspense>
    </section>
  );
}