import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import ReviewActions from "@/components/admin/ReviewActions";
import AddReviewForm from "@/components/admin/AddReviewForm";

export const metadata: Metadata = {
  title: "Reviews",
  robots: { index: false, follow: false },
};

const ORDER = ["pending", "approved", "rejected"] as const;
const TITLES: Record<(typeof ORDER)[number], string> = {
  pending: "Waiting for approval",
  approved: "Approved (shown on the site)",
  rejected: "Rejected (hidden)",
};

async function ReviewsAdmin() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("reviews")
    .select("id, name, rating, body, status, is_sample, created_at")
    .order("created_at", { ascending: false });

  if (error) return <p className="auth-error">Could not load reviews.</p>;

  const list = data ?? [];

  return (
    <>
      <div className="img-slot" style={{ marginBottom: 28 }}>
        <h2>Add a review</h2>
        <AddReviewForm />
      </div>

      {list.length === 0 && <p className="admin-loading">No reviews yet.</p>}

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
                  <li key={r.id} className={status === "pending" ? "enq enq-new" : "enq"}>
                    <div className="enq-head">
                      <div>
                        <strong>{r.name}</strong>{" "}
                        <span className="enq-date">
                          {"★".repeat(r.rating)}
                          {"☆".repeat(5 - r.rating)}
                          {r.is_sample ? " · sample" : ""}
                        </span>
                      </div>
                      <span className="enq-date">
                        {new Date(r.created_at).toLocaleString("en-GB", { timeZone: "UTC" })} UTC
                      </span>
                    </div>
                    <p className="enq-message">{r.body}</p>
                    <ReviewActions id={r.id} status={r.status} />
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

export default function AdminReviewsPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Reviews</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <ReviewsAdmin />
      </Suspense>
    </section>
  );
}