import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { FIELDS, GROUPS } from "@/lib/content-defaults";
import ContentForm from "@/components/admin/ContentForm";

export const metadata: Metadata = {
  title: "Site text",
  robots: { index: false, follow: false },
};

async function ContentAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_content").select("key, value");
  const saved = new Map(data?.map((r) => [r.key, r.value]) ?? []);

  return (
    <>
      <p className="admin-loading">
        Change any text below and save the section. Clear a field and save to bring back the original
        text.
      </p>
      {GROUPS.map((g) => (
        <ContentForm
          key={g.id}
          group={g.id}
          title={g.label}
          fields={FIELDS.filter((f) => f.group === g.id).map((f) => ({
            key: f.key,
            label: f.label,
            multiline: "multiline" in f ? f.multiline : false,
            value: saved.get(f.key) ?? f.value,
          }))}
        />
      ))}
    </>
  );
}

export default function AdminContentPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Site text</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <ContentAdmin />
      </Suspense>
    </section>
  );
}