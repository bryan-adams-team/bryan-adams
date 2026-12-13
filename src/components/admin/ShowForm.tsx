"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ShowFormState } from "@/app/admin/shows/actions";

type Props = {
  action: (prev: ShowFormState, formData: FormData) => Promise<ShowFormState>;
  submitLabel: string;
  initial?: {
    date: string;
    venue: string;
    city: string;
    country: string;
    ticket_url: string;
    ticket_source: string;
    own_tickets: boolean;
    own_price_text: string;
    sold_out: boolean;
    published: boolean;
  };
};

export default function ShowForm({ action, submitLabel, initial }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as ShowFormState);

  return (
    <form action={formAction} className="auth-form admin-form">
      <label>
        Date
        <input type="date" name="date" defaultValue={initial?.date ?? ""} required />
      </label>
      <label>
        Venue
        <input type="text" name="venue" defaultValue={initial?.venue ?? ""} maxLength={120} required />
      </label>
      <label>
        City
        <input type="text" name="city" defaultValue={initial?.city ?? ""} maxLength={120} required />
      </label>
      <label>
        Country
        <input type="text" name="country" defaultValue={initial?.country ?? ""} maxLength={120} required />
      </label>

      <p className="focus-title">Ticket options (both are optional)</p>

      <label>
        Option 1: trusted seller name (for example Ticketmaster)
        <input type="text" name="ticket_source" defaultValue={initial?.ticket_source ?? ""} maxLength={60} />
      </label>
      <label>
        Option 1: trusted seller link (starts with https://)
        <input
          type="url"
          name="ticket_url"
          defaultValue={initial?.ticket_url ?? ""}
          maxLength={500}
          placeholder="https://"
        />
      </label>

      <label className="admin-toggle">
        <input type="checkbox" name="own_tickets" defaultChecked={initial?.own_tickets ?? false} />
        <span className="admin-switch" aria-hidden="true" />
        Option 2: sell tickets on this site (only if you are authorised)
      </label>
      <label>
        Option 2: price line (for example “$50 per ticket”)
        <input type="text" name="own_price_text" defaultValue={initial?.own_price_text ?? ""} maxLength={60} />
      </label>

      <label className="admin-check">
        <input type="checkbox" name="sold_out" defaultChecked={initial?.sold_out ?? false} />
        Sold out
      </label>
      <label className="admin-check">
        <input type="checkbox" name="published" defaultChecked={initial?.published ?? true} />
        Published (visible on the public site)
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}

      <div className="admin-actions">
        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link href="/admin/shows" className="hero-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}