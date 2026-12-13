import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { IMAGE_SLOTS, imageUrl } from "@/lib/image-slots";
import ImageSlotForm from "@/components/admin/ImageSlotForm";

export const metadata: Metadata = {
  title: "Manage images",
  robots: { index: false, follow: false },
};

async function Slots() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("site_images")
    .select("slot, path, alt, credit, focus_y");

  return (
    <div className="img-grid">
      {IMAGE_SLOTS.map((s) => {
        const row = data?.find((r) => r.slot === s.key);
        return (
          <ImageSlotForm
            key={s.key}
            slot={s.key}
            label={s.label}
            current={
              row
                ? {
                    url: imageUrl(row.path),
                    alt: row.alt,
                    credit: row.credit,
                    focus: row.focus_y,
                  }
                : undefined
            }
          />
        );
      })}
    </div>
  );
}

export default function AdminImagesPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Images</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <p className="admin-loading">
        Upload only photos you are authorized to use. Every photo is shrunk automatically to keep the
        site fast.
      </p>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <Slots />
      </Suspense>
    </section>
  );
}