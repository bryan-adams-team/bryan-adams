"use client";

import { useActionState, useEffect, useRef } from "react";
import { addReview, type ReviewAddState } from "@/app/admin/reviews/actions";

export default function AddReviewForm() {
  const [state, action, pending] = useActionState(addReview, {} as ReviewAddState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form ref={formRef} action={action} className="auth-form admin-form">
      <p className="admin-loading">
        Only add reviews that real people gave you, with their permission. Do not invent reviews. If
        you add a placeholder, switch on “sample” so it is labelled.
      </p>

      <label>
        Reviewer name
        <input type="text" name="name" maxLength={80} required />
      </label>

      <div role="radiogroup" aria-label="Rating">
        <p className="focus-title">Rating</p>
        <div className="focus-options">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="focus-opt">
              <input type="radio" name="rating" value={n} defaultChecked={n === 5} />
              {n} ★
            </label>
          ))}
        </div>
      </div>

      <label>
        Review
        <textarea name="body" rows={4} minLength={10} maxLength={1000} required />
      </label>

      <label className="admin-toggle">
        <input type="checkbox" name="approved" defaultChecked />
        <span className="admin-switch" aria-hidden="true" />
        Show on the public site straight away
      </label>
      <label className="admin-toggle">
        <input type="checkbox" name="is_sample" />
        <span className="admin-switch" aria-hidden="true" />
        This is a sample review (shows a “Sample review” label)
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && <p className="img-ok">Review added.</p>}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Adding…" : "Add review"}
      </button>
    </form>
  );
}