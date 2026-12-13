import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { imageUrl } from "@/lib/image-slots";
import CategoryForm from "@/components/admin/CategoryForm";
import GiftForm from "@/components/admin/GiftForm";

export const metadata: Metadata = {
  title: "Gifts",
  robots: { index: false, follow: false },
};

async function GiftsAdmin() {
  const { supabase } = await requireAdmin();

  const [cats, gifts] = await Promise.all([
    supabase
      .from("gift_categories")
      .select("id, name, sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("gifts")
      .select("id, category_id, name, description, price_text, image_path, sort_order, published, is_sample")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  const categories = (cats.data ?? []).map((c) => ({ id: c.id, name: c.name }));

  return (
    <>
      <h2 className="admin-sub">Categories</h2>
      <div className="img-grid">
        {cats.data?.map((c) => (
          <CategoryForm key={c.id} category={c} />
        ))}
        <CategoryForm />
      </div>

      <h2 className="admin-sub">Gifts</h2>
      <p className="admin-loading">
        Only list gifts you are authorized to offer. Photos are shrunk automatically.
      </p>
      <div className="img-grid">
        {gifts.data?.map((g) => (
          <GiftForm
            key={g.id}
            categories={categories}
            gift={{
              id: g.id,
              category_id: g.category_id,
              name: g.name,
              description: g.description,
              price_text: g.price_text,
              image_url: g.image_path ? imageUrl(g.image_path) : null,
              sort_order: g.sort_order,
              published: g.published,
              is_sample: g.is_sample,
            }}
          />
        ))}
        <GiftForm categories={categories} />
      </div>
    </>
  );
}

export default function AdminGiftsPage() {
  return (
    <section className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Gifts</h1>
          <Link href="/admin" className="admin-link">
            ← Back to dashboard
          </Link>
        </div>
      </div>
      <Suspense fallback={<p className="admin-loading">Loading…</p>}>
        <GiftsAdmin />
      </Suspense>
    </section>
  );
}