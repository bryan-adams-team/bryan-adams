"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveMilestone, deleteMilestone, type AboutState } from "@/app/admin/about/actions";

type Props = {
  milestone?: {
    id: string;
    year: string;
    title: string;
    text: string;
    sort_order: number;
    published: boolean;
  };
};

export default function MilestoneForm({ milestone }: Props) {
  const [state, action, pending] = useActionState(saveMilestone, {} as AboutState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !milestone) formRef.current?.reset();
  }, [state.ok, milestone]);

  return (
    <div className="img-slot">
      <form ref={formRef} action={action} className="auth-form admin-form">
        {milestone && <input type="hidden" name="id" value={milestone.id} />}

        <label>
          Year
          <input type="text" name="year" defaultValue={milestone?.year ?? ""} maxLength={20} required />
        </label>
        <label>
          Title
          <input type="text" name="title" defaultValue={milestone?.title ?? ""} maxLength={120} required />
        </label>
        <label>
          Description (optional)
          <textarea name="text" rows={3} maxLength={500} defaultValue={milestone?.text ?? ""} />
        </label>
        <label>
          Order (smaller numbers come first)
          <input type="number" name="sort_order" defaultValue={milestone?.sort_order ?? 0} required />
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="published" defaultChecked={milestone?.published ?? true} />
          <span className="admin-switch" aria-hidden="true" />
          Visible on the public site
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : milestone ? "Save changes" : "Add milestone"}
        </button>
      </form>

      {milestone && (
        <form action={deleteMilestone} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={milestone.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this milestone?")) e.preventDefault();
            }}
          >
            Delete milestone
          </button>
        </form>
      )}
    </div>
  );
}