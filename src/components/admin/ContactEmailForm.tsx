"use client";

import { useActionState } from "react";
import { saveEmailSettings, type ContactState } from "@/app/admin/contact/actions";

type Props = {
  enabled: boolean;
  displayEmail: string;
  recipientEmail: string;
  intro: string;
};

export default function ContactEmailForm(props: Props) {
  const [state, action, pending] = useActionState(saveEmailSettings, {} as ContactState);

  return (
    <form action={action} className="auth-form admin-form">
      <label className="admin-toggle">
        <input type="checkbox" name="email_enabled" defaultChecked={props.enabled} />
        <span className="admin-switch" aria-hidden="true" />
        Email enquiries are on
      </label>

      <label>
        Email address shown to visitors (optional)
        <input type="email" name="display_email" defaultValue={props.displayEmail} maxLength={160} />
      </label>

      <label>
        Recipient email (private, where enquiries are sent)
        <input type="email" name="recipient_email" defaultValue={props.recipientEmail} maxLength={160} />
      </label>

      <label>
        Short intro above the form (optional)
        <input type="text" name="intro" defaultValue={props.intro} maxLength={400} />
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && <p className="img-ok">Saved.</p>}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Saving…" : "Save email settings"}
      </button>
    </form>
  );
}