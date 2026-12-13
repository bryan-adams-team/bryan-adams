"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { submitPayment, type PayState } from "@/app/membership/pay-actions";
import CopyButton from "@/components/CopyButton";

export type PayLabels = {
  payNow: string;
  title: string;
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

export type PayDetails = {
  isSample: boolean;
  accountName: string;
  bankName: string;
  accountNumber: string;
  instructions: string;
};

type Props = {
  tier: { id: string; name: string; price: string };
  details: PayDetails;
  labels: PayLabels;
};

export default function PayButton({ tier, details, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, action, pending] = useActionState(submitPayment, {} as PayState);

  const rows: [string, string][] = [
    [labels.accountName, details.accountName],
    [labels.bank, details.bankName],
    [labels.accountNumber, details.accountNumber],
  ];

  return (
    <>
      <button
        type="button"
        className="hero-primary mem-cta"
        onClick={() => dialogRef.current?.showModal()}
      >
        {labels.payNow}
      </button>

      <dialog
        ref={dialogRef}
        className="pay-dialog"
        aria-label={labels.title}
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
            {tier.name}
            {tier.price && <span> · {tier.price}</span>}
          </p>

          {state.ok ? (
            <div className="pay-done" role="status">
              <h3>{labels.doneTitle}</h3>
              <p>{labels.doneText}</p>
              {state.reference && <CopyButton value={state.reference} ariaLabel="Copy reference code" />}
              <Link href="/membership/status" className="story-link">
                {labels.statusLink}
              </Link>
            </div>
          ) : (
            <>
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
                <input type="hidden" name="tier_id" value={tier.id} />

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
        </div>
      </dialog>
    </>
  );
}