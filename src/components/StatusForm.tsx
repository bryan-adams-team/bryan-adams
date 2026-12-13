"use client";

import { useActionState } from "react";
import { checkPayment, type StatusState } from "@/app/membership/pay-actions";

export type StatusLabels = {
  reference: string;
  email: string;
  check: string;
  pending: string;
  rejected: string;
  notFound: string;
};

export default function StatusForm({ labels }: { labels: StatusLabels }) {
  const [state, action, pending] = useActionState(checkPayment, {} as StatusState);

  return (
    <div className="status-wrap">
      <form action={action} className="auth-form">
        <label>
          {labels.reference}
          <input type="text" name="reference" placeholder="BA-XXXXXXXX" maxLength={20} required />
        </label>
        <label>
          {labels.email}
          <input type="email" name="email" maxLength={160} required />
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}

        <button type="submit" className="hero-primary" disabled={pending}>
          {labels.check}
        </button>
      </form>

      {state.result === "confirmed" && (
        <div className="contact-done" role="status">
          <h3>✓</h3>
          <p>{state.thanks}</p>
        </div>
      )}
      {state.result === "pending" && (
        <div className="contact-done" role="status">
          <p>{labels.pending}</p>
        </div>
      )}
      {state.result === "rejected" && (
        <div className="contact-done" role="status">
          <p>{labels.rejected}</p>
        </div>
      )}
      {state.result === "notfound" && (
        <div className="contact-done" role="status">
          <p>{labels.notFound}</p>
        </div>
      )}
    </div>
  );
}