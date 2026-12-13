"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveCategory, deleteCategory, type GiftState } from "@/app/admin/gifts/actions";

type Props = { category?: { id: string; name: string; sort_order: number } };

export default function CategoryForm({ category }: Props) {
  const [state, action, pending] = useActionState(saveCategory, {} as GiftState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !category) formRef.current?.reset();
  }, [state.ok, category]);

  return (
    <div className="img-slot">
      <form ref={formRef} action={action} className="auth-form admin-form">
        {category && <input type="hidden" name="id" value={category.id} />}
        <label>
          Category name
          <input type="text" name="name" defaultValue={category?.name ?? ""} maxLength={60} required />
        </label>
        <label>
          Order (smaller numbers come first)
          <input type="number" name="sort_order" defaultValue={category?.sort_order ?? 0} required />
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : category ? "Save category" : "Add category"}
        </button>
      </form>

      {category && (
        <form action={deleteCategory} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={category.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this category? Its gifts stay, without a category.")) {
                e.preventDefault();
              }
            }}
          >
            Delete category
          </button>
        </form>
      )}
    </div>
  );
}