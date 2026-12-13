"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef } from "react";
import { saveGift, deleteGift, type GiftState } from "@/app/admin/gifts/actions";

type Props = {
  categories: { id: string; name: string }[];
  gift?: {
    id: string;
    category_id: string | null;
    name: string;
    description: string;
    price_text: string;
    image_url: string | null;
    sort_order: number;
    published: boolean;
    is_sample: boolean;
  };
};

export default function GiftForm({ categories, gift }: Props) {
  const [state, action, pending] = useActionState(saveGift, {} as GiftState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !gift) formRef.current?.reset();
  }, [state.ok, gift]);

  return (
    <div className="img-slot">
      {gift?.image_url && (
        <div className="img-slot-preview">
          <Image
            src={gift.image_url}
            alt={gift.name}
            width={640}
            height={220}
            style={{ width: "100%", height: 180, objectFit: "cover" }}
          />
        </div>
      )}

      <form ref={formRef} action={action} className="auth-form admin-form">
        {gift && <input type="hidden" name="id" value={gift.id} />}

        <label>
          Gift name
          <input type="text" name="name" defaultValue={gift?.name ?? ""} maxLength={80} required />
        </label>

        <div role="radiogroup" aria-label="Category">
          <p className="focus-title">Category</p>
          <div className="focus-options">
            {[{ id: "", name: "None" }, ...categories].map((c) => (
              <label key={c.id || "none"} className="focus-opt">
                <input
                  type="radio"
                  name="category_id"
                  value={c.id}
                  defaultChecked={(gift?.category_id ?? "") === c.id}
                />
                {c.name}
              </label>
            ))}
          </div>
        </div>

        <label>
          Description (optional)
          <textarea name="description" rows={3} maxLength={1000} defaultValue={gift?.description ?? ""} />
        </label>
        <label>
          Price line (optional)
          <input type="text" name="price_text" defaultValue={gift?.price_text ?? ""} maxLength={60} />
        </label>
        <label>
          {gift?.image_url
            ? "New photo (leave empty to keep the current one)"
            : "Photo (JPG, PNG or WebP, up to 8 MB)"}
          <input type="file" name="file" accept="image/jpeg,image/png,image/webp" />
        </label>
        <label className="admin-check">
          <input type="checkbox" name="permission" />
          I have permission to use this photo (needed for new photos)
        </label>
        {gift?.image_url && (
          <label className="admin-check">
            <input type="checkbox" name="remove_image" />
            Remove the current photo
          </label>
        )}
        <label>
          Order (smaller numbers come first)
          <input type="number" name="sort_order" defaultValue={gift?.sort_order ?? 0} required />
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="published" defaultChecked={gift?.published ?? true} />
          <span className="admin-switch" aria-hidden="true" />
          Visible on the public site
        </label>
        <label className="admin-toggle">
          <input type="checkbox" name="is_sample" defaultChecked={gift?.is_sample ?? false} />
          <span className="admin-switch" aria-hidden="true" />
          This is sample content (not real)
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : gift ? "Save changes" : "Add gift"}
        </button>
      </form>

      {gift && (
        <form action={deleteGift} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={gift.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this gift and its photo?")) e.preventDefault();
            }}
          >
            Delete gift
          </button>
        </form>
      )}
    </div>
  );
}