import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import DeleteShowButton from "@/components/admin/DeleteShowButton";

export const metadata: Metadata = {
  title: "Manage shows",
  robots: { index: false, follow: false },
};

async function ShowsTable() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("shows")
    .select("id, date, venue, city, country, sold_out, published")
    .order("date", { ascending: true });

  if (error) {
    return <p className="auth-error">Could not load shows.</p>;
  }

  if (!data || data.length === 0) {
    return <p className="admin-loading">No shows yet. Click “Add show” to create one.</p>;
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Venue</th>
            <th>Location</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {data.map((s) => (
            <tr key={s.id}>
              <td>{s.date}</td>
              <td>{s.venue}</td>
              <td>
                {s.city}, {s.country}
              </td>
              <td>
                {s.published ? "Published" : "Hidden"}
                {s.sold_out ? " · Sold out" : ""}
              </td>
              <td className="admin-row-actions">
                <Link href={`/admin/shows/${s.id}`} className="admin-link">
                  Edit
                </Link>
                <DeleteShowButton id={s.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminShowsPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Shows</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
        <Link href="/admin/shows/new" className="hero-primary">
          Add show
        </Link>
      </div>

      <Suspense fallback={<p className="admin-loading">Loading shows…</p>}>
        <ShowsTable />
      </Suspense>
    </section>
  );
}