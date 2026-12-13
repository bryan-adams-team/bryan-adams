import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import CommunityActions from "@/components/admin/CommunityActions";
import CopyButton from "@/components/CopyButton";

export const metadata: Metadata = {
  title: "Community requests",
  robots: { index: false, follow: false },
};

const ORDER = ["new", "added"] as const;
const TITLES: Record<(typeof ORDER)[number], string> = {
  new: "Waiting to be added",
  added: "Already added",
};

async function Requests() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("community_requests")
    .select("id, name, word, status, created_at")
    .order("created_at", { ascending: false });

  if (error) return <p className="auth-error">Could not load requests.</p>;
  const list = data ?? [];
  if (list.length === 0) return <p className="admin-loading">No requests yet.</p>;

  return (
    <>
      <p className="admin-loading">
        When someone messages you with their name and word, match them here, then add them to your
        group. The word is only for recognising them. It is not a password.
      </p>

      {ORDER.map((status) => {
        const items = list.filter((r) => r.status === status);
        return (
          <div key={status}>
            <h2 className="admin-sub">
              {TITLES[status]} ({items.length})
            </h2>
            {items.length === 0 ? (
              <p className="admin-loading">Nothing here.</p>
            ) : (
              <ul className="enq-list">
                {items.map((r) => (
                  <li key={r.id} className={status === "new" ? "enq enq-new" : "enq"}>
                    <div className="enq-head">
                      <strong>{r.name}</strong>
                      <span className="enq-date">
                        {new Date(r.created_at).toLocaleString("en-GB", { timeZone: "UTC" })} UTC
                      </span>
                    </div>
                    <div className="don-row" style={{ marginBottom: 16 }}>
                      <div className="don-row-text">
                        <span className="don-label">Word</span>
                        <span className="don-value">{r.word}</span>
                      </div>
                      <CopyButton value={r.word} ariaLabel={`Copy word for ${r.name}`} />
                    </div>
                    <CommunityActions id={r.id} status={r.status} />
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

export default function AdminCommunityPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Community requests</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <Requests />
      </Suspense>
    </section>
  );
}