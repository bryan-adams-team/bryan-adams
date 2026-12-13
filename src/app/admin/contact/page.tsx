import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import ContactEmailForm from "@/components/admin/ContactEmailForm";
import PlatformForm from "@/components/admin/PlatformForm";

export const metadata: Metadata = {
  title: "Contact settings",
  robots: { index: false, follow: false },
};

async function ContactContent() {
  const { supabase } = await requireAdmin();

  const [settings, priv, platforms] = await Promise.all([
    supabase.from("contact_settings").select("email_enabled, display_email, intro").eq("id", 1).single(),
    supabase.from("contact_private").select("recipient_email").eq("id", 1).single(),
    supabase.from("contact_platforms").select("id, name, url, enabled").order("created_at"),
  ]);

  return (
    <>
      <div className="img-slot" style={{ marginBottom: 28 }}>
        <h2>Option A: Email enquiries</h2>
        <ContactEmailForm
          enabled={settings.data?.email_enabled ?? false}
          displayEmail={settings.data?.display_email ?? ""}
          recipientEmail={priv.data?.recipient_email ?? ""}
          intro={settings.data?.intro ?? ""}
        />
      </div>

      <h2 className="admin-sub">Option B: External contact platforms</h2>
      <p className="admin-loading">
        Use only verified, authorized links. Never add private accounts that imply personal contact
        with Bryan Adams.
      </p>

      <div className="img-grid">
        {platforms.data?.map((p) => (
          <PlatformForm key={p.id} platform={p} />
        ))}
        <PlatformForm />
      </div>
    </>
  );
}

export default function AdminContactPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Contact settings</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <ContactContent />
      </Suspense>
    </section>
  );
}