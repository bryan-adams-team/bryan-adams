"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { submitTicketOrder, type TicketState } from "@/app/shows/ticket-actions";
import CopyButton from "@/components/CopyButton";

export type TicketLabels = {
  buy: string;
  soldOut: string;
  title: string;
  hereTitle: string;
  hereNote: string;
  externalPrefix: string;
  externalDefault: string;
  externalNote: string;
  qty: string;
  back: string;
  sendTo: string;
  accountName: string;
  bank: string;
  accountNumber: string;
  sampleWarning: string;
  name: string;
  email: string;
  proof: string;
  submit: string;
  sending: string;
  close: string;
  doneTitle: string;
  doneText: string;
  statusLink: string;
};

export type TicketShow = {
  id: string;
  venue: string;
  city: string;
  country: string;
  soldOut: boolean;
  ticketUrl?: string;
  ticketSource?: string;
  ownTickets: boolean;
  ownPrice?: string;
};

export type TicketPay = {
  isSample: boolean;
  accountName: string;
  bankName: string;
  accountNumber: string;
  instructions: string;
} | null;

type Props = {
  show: TicketShow;
  when: string;
  details: TicketPay;
  labels: TicketLabels;
  children: React.ReactNode;
};

export default function ShowTickets({ show, when, details, labels, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"choose" | "own">("choose");
  const [state, action, pending] = useActionState(submitTicketOrder, {} as TicketState);

  const canOwn = show.ownTickets && Boolean(details) && !show.soldOut;
  const canExternal = Boolean(show.ticketUrl) && !show.soldOut;

  if (!canOwn && !canExternal) {
    return (
      <div className="show-row">
        {children}
        {show.soldOut && <span className="show-status">{labels.soldOut}</span>}
      </div>
    );
  }

  const source = show.ticketSource || labels.externalDefault;
  const externalTitle = `${labels.externalPrefix} ${source}`;

  const rows: [string, string][] = details
    ? [
        [labels.accountName, details.accountName],
        [labels.bank, details.bankName],
        [labels.accountNumber, details.accountNumber],
      ]
    : [];

  return (
    <>
      <button
        type="button"
        className="show-row show-btn"
        aria-haspopup="dialog"
        aria-label={`${labels.buy}: ${show.venue}, ${show.city}, ${when}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        {children}
        <span className="show-buy">{labels.buy}</span>
      </button>

      <dialog
        ref={dialogRef}
        className="pay-dialog"
        aria-label={labels.title}
        onClose={() => setMode("choose")}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="pay-inner">
          <button
            type="button"
            className="pay-x"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
          >
            ✕
          </button>

          <h2>{labels.title}</h2>
          <p className="pay-tier">
            {show.venue} · {show.city}, {show.country} · {when}
          </p>

          {mode === "choose" && (
            <div className="tk-options">
              {canOwn && (
                <div className="tk-card">
                  <h3>{labels.hereTitle}</h3>
                  {show.ownPrice && <p className="tk-price">{show.ownPrice}</p>}
                  <p>{labels.hereNote}</p>
                  <button type="button" className="hero-primary" onClick={() => setMode("own")}>
                    {labels.hereTitle}
                  </button>
                </div>
              )}

              {canExternal && (
                <div className="tk-card">
                  <h3>{externalTitle}</h3>
                  <p>{labels.externalNote}</p>
                  <a
                    className="hero-secondary"
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {externalTitle}
                  </a>
                </div>
              )}
            </div>
          )}

          {mode === "own" && canOwn && details && (
            <>
              {state.ok ? (
                <div className="pay-done" role="status">
                  <h3>{labels.doneTitle}</h3>
                  <p>{labels.doneText}</p>
                  <p className="pay-ref">{state.reference}</p>
                  {state.reference && (
                    <CopyButton value={state.reference} ariaLabel="Copy reference code" />
                  )}
                  <p>
                    <Link href="/membership/status" className="story-link">
                      {labels.statusLink}
                    </Link>
                  </p>
                </div>
              ) : (
                <>
                  <button type="button" className="admin-link tk-back" onClick={() => setMode("choose")}>
                    ← {labels.back}
                  </button>

                  {details.isSample && (
                    <p className="don-sample" role="alert">
                      {labels.sampleWarning}
                    </p>
                  )}

                  <p className="pay-sendto">{labels.sendTo}</p>
                  <div className="don-rows pay-rows">
                    {rows
                      .filter(([, v]) => v)
                      .map(([label, value]) => (
                        <div key={label} className="don-row">
                          <div className="don-row-text">
                            <span className="don-label">{label}</span>
                            <span className="don-value">{value}</span>
                          </div>
                          <CopyButton value={value} ariaLabel={`Copy ${label.toLowerCase()}`} />
                        </div>
                      ))}
                  </div>
                  {details.instructions && <p className="pay-instructions">{details.instructions}</p>}

                  <form action={action} className="auth-form">
                    <input type="hidden" name="show_id" value={show.id} />

                    <label>
                      {labels.qty}
                      <input type="number" name="qty" min={1} max={10} defaultValue={1} required />
                    </label>
                    <label>
                      {labels.name}
                      <input type="text" name="name" maxLength={120} autoComplete="name" required />
                    </label>
                    <label>
                      {labels.email}
                      <input type="email" name="email" maxLength={160} autoComplete="email" required />
                    </label>
                    <label>
                      {labels.proof}
                      <input type="file" name="proof" accept="image/jpeg,image/png,image/webp" required />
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
                      {pending ? labels.sending : labels.submit}
                    </button>
                  </form>
                </>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}