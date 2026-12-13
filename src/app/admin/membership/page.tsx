import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import TierForm from "@/components/admin/TierForm";

export const metadata: Metadata = {
  title: "Membership tiers",
  robots: { index: false, follow: false },
};

async function TiersAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("membership_tiers")
    .select("id, name, price_text, benefits, sort_order, published, is_sample")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  return (
    <>
      <p className="admin-loading">
        The 3D cards appear when at least 3 tiers are visible. With fewer, only the list shows. Only
        publish real prices and benefits that are authorized.
      </p>
      <div className="img-grid">
        {data?.map((t) => (
          <TierForm key={t.id} tier={t} />
        ))}
        <TierForm />
      </div>
    </>
  );
}

export default function AdminMembershipPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Membership tiers</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <TiersAdmin />
      </Suspense>
    </section>
  );
}