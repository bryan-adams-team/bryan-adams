import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import DonationSettingsForm from "@/components/admin/DonationSettingsForm";
import DonationMethodForm from "@/components/admin/DonationMethodForm";

export const metadata: Metadata = {
  title: "Donations",
  robots: { index: false, follow: false },
};

async function DonationsAdmin() {
  const { supabase } = await requireAdmin();

  const [settings, methods] = await Promise.all([
    supabase.from("donation_settings").select("campaign_title, campaign_text, notice").eq("id", 1).single(),
    supabase
      .from("donation_methods")
      .select(
        "id, kind, name, enabled, is_sample, instructions, account_name, bank_name, account_number, network, wallet_address, sort_order"
      )
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  return (
    <>
      <div className="img-slot" style={{ marginBottom: 28 }}>
        <h2>Campaign</h2>
        <DonationSettingsForm
          title={settings.data?.campaign_title ?? ""}
          text={settings.data?.campaign_text ?? ""}
          notice={settings.data?.notice ?? ""}
        />
      </div>

      <h2 className="admin-sub">Payment methods</h2>
      <p className="admin-loading">
        Only turn a method on when the details are verified and you are authorized to collect
        donations. Sample entries must stay switched off.
      </p>

      <div className="img-grid">
        {methods.data?.map((m) => (
          <DonationMethodForm key={m.id} method={m as never} />
        ))}
        <DonationMethodForm />
      </div>
    </>
  );
}

export default function AdminDonationsPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Donations</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <DonationsAdmin />
      </Suspense>
    </section>
  );
}