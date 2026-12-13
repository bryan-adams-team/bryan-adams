import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import ShowForm from "@/components/admin/ShowForm";
import { updateShow } from "../actions";

export const metadata: Metadata = {
  title: "Edit show",
  robots: { index: false, follow: false },
};

async function EditContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();

  const { data } = await supabase
    .from("shows")
    .select(
      "date, venue, city, country, ticket_url, ticket_source, own_tickets, own_price_text, sold_out, published"
    )
    .eq("id", id)
    .single();

  if (!data) notFound();

  return (
    <ShowForm action={updateShow.bind(null, id)} submitLabel="Save changes" initial={data} />
  );
}

export default function EditShowPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="admin-wrap">
      <div className="auth-card admin-card">
        <h1>Edit show</h1>
        <Suspense fallback={<p className="admin-loading">Loading…</p>}>
          <EditContent params={params} />
        </Suspense>
      </div>
    </section>
  );
}