"use client";

import { useActionState, useState } from "react";
import { submitReview, type ReviewState } from "@/app/reviews/actions";

export type ReviewLabels = {
  name: string;
  rating: string;
  message: string;
  send: string;
  sending: string;
  thanksTitle: string;
  thanksText: string;
};

export default function ReviewForm({ labels }: { labels: ReviewLabels }) {
  const [state, action, pending] = useActionState(submitReview, {} as ReviewState);
  const [rating, setRating] = useState(5);

  if (state.ok) {
    return (
      <div className="contact-done" role="status">
        <h3>{labels.thanksTitle}</h3>
        <p>{labels.thanksText}</p>
      </div>
    );
  }

  return (
    <form action={action} className="auth-form">
      <label>
        {labels.name}
        <input type="text" name="name" maxLength={80} autoComplete="name" required />
      </label>

      <div role="radiogroup" aria-label={labels.rating}>
        <p className="focus-title">{labels.rating}</p>
        <div className="focus-options">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={rating === n ? "focus-opt is-on" : "focus-opt"}>
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
              />
              {n} ★
            </label>
          ))}
        </div>
      </div>

      <label>
        {labels.message}
        <textarea name="body" rows={5} minLength={10} maxLength={1000} required />
      </label>

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="new-password" />
        </label>
      </div>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? labels.sending : labels.send}
      </button>
    </form>
  );
}