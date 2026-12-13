import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import AboutForm from "@/components/admin/AboutForm";
import MilestoneForm from "@/components/admin/MilestoneForm";

export const metadata: Metadata = {
  title: "About page",
  robots: { index: false, follow: false },
};

async function AboutAdmin() {
  const { supabase } = await requireAdmin();

  const [about, milestones] = await Promise.all([
    supabase.from("about_page").select("hero_text, body").eq("id", 1).single(),
    supabase
      .from("milestones")
      .select("id, year, title, text, sort_order, published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  return (
    <>
      <div className="img-slot" style={{ marginBottom: 28 }}>
        <h2>Biography</h2>
        <AboutForm heroText={about.data?.hero_text ?? ""} body={about.data?.body ?? ""} />
      </div>

      <h2 className="admin-sub">Career milestones</h2>
      <div className="img-grid">
        {milestones.data?.map((m) => (
          <MilestoneForm key={m.id} milestone={m} />
        ))}
        <MilestoneForm />
      </div>
    </>
  );
}

export default function AdminAboutPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>About page</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <AboutAdmin />
      </Suspense>
    </section>
  );
}