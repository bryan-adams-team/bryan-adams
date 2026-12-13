"use client";

import { useActionState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/contact/actions";

export type FormLabels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  thanksTitle: string;
  thanksText: string;
};

export default function ContactForm({ labels }: { labels: FormLabels }) {
  const [state, action, pending] = useActionState(sendEnquiry, {} as EnquiryState);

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
        <input type="text" name="name" autoComplete="name" maxLength={120} required />
      </label>
      <label>
        {labels.email}
        <input type="email" name="email" autoComplete="email" maxLength={160} required />
      </label>
      <label>
        {labels.message}
        <textarea name="message" rows={6} maxLength={3000} required />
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