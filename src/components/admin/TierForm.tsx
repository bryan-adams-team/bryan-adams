"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveTier, deleteTier, type TierState } from "@/app/admin/membership/actions";

type Props = {
  tier?: {
    id: string;
    name: string;
    price_text: string;
    benefits: string;
    sort_order: number;
    published: boolean;
    is_sample: boolean;
  };
};

export default function TierForm({ tier }: Props) {
  const [state, action, pending] = useActionState(saveTier, {} as TierState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !tier) formRef.current?.reset();
  }, [state.ok, tier]);

  return (
    <div className="img-slot">
      <form ref={formRef} action={action} className="auth-form admin-form">
        {tier && <input type="hidden" name="id" value={tier.id} />}

        <label>
          Tier name
          <input type="text" name="name" defaultValue={tier?.name ?? ""} maxLength={40} required />
        </label>
        <label>
          Price line (for example “Free” or “$5 per month”)
          <input type="text" name="price_text" defaultValue={tier?.price_text ?? ""} maxLength={60} />
        </label>
        <label>
          Benefits (one per line, up to 8)
          <textarea name="benefits" rows={5} defaultValue={tier?.benefits ?? ""} />
        </label>
        <label>
          Order (smaller numbers come first)
          <input type="number" name="sort_order" defaultValue={tier?.sort_order ?? 0} required />
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="published" defaultChecked={tier?.published ?? true} />
          <span className="admin-switch" aria-hidden="true" />
          Visible on the public site
        </label>
        <label className="admin-toggle">
          <input type="checkbox" name="is_sample" defaultChecked={tier?.is_sample ?? false} />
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
          {pending ? "Saving…" : tier ? "Save changes" : "Add tier"}
        </button>
      </form>

      {tier && (
        <form action={deleteTier} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={tier.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this tier?")) e.preventDefault();
            }}
          >
            Delete tier
          </button>
        </form>
      )}
    </div>
  );
}