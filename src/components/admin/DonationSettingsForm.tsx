"use client";

import { useActionState } from "react";
import { saveDonationSettings, type DonationState } from "@/app/admin/donations/actions";

type Props = { title: string; text: string; notice: string };

export default function DonationSettingsForm({ title, text, notice }: Props) {
  const [state, action, pending] = useActionState(saveDonationSettings, {} as DonationState);

  return (
    <form action={action} className="auth-form admin-form">
      <label>
        Campaign title
        <input type="text" name="campaign_title" defaultValue={title} maxLength={120} required />
      </label>
      <label>
        Campaign description
        <textarea name="campaign_text" rows={4} maxLength={2000} defaultValue={text} />
      </label>
      <label>
        Safety notice shown above the payment details
        <textarea name="notice" rows={3} maxLength={500} defaultValue={notice} />
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && <p className="img-ok">Saved.</p>}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Saving…" : "Save campaign"}
      </button>
    </form>
  );
}