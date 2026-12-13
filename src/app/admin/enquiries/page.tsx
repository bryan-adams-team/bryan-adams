import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import EnquiryActions from "@/components/admin/EnquiryActions";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

async function Inbox() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("enquiries")
    .select("id, name, email, message, read, created_at")
    .order("created_at", { ascending: false });

  if (error) return <p className="auth-error">Could not load enquiries.</p>;
  if (!data || data.length === 0) {
    return <p className="admin-loading">No enquiries yet.</p>;
  }

  return (
    <ul className="enq-list">
      {data.map((e) => (
        <li key={e.id} className={e.read ? "enq" : "enq enq-new"}>
          <div className="enq-head">
            <div>
              <strong>{e.name}</strong>{" "}
              <a href={`mailto:${e.email}`} className="admin-link">
                {e.email}
              </a>
            </div>
            <span className="enq-date">
              {new Date(e.created_at).toLocaleString("en-GB", { timeZone: "UTC" })} UTC
              {!e.read && <span className="enq-badge">New</span>}
            </span>
          </div>
          <p className="enq-message">{e.message}</p>
          <EnquiryActions id={e.id} read={e.read} />
        </li>
      ))}
    </ul>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Enquiries</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <Inbox />
      </Suspense>
    </section>
  );
}