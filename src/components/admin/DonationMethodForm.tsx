"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  saveDonationMethod,
  deleteDonationMethod,
  type DonationState,
} from "@/app/admin/donations/actions";

type Method = {
  id: string;
  kind: "bank" | "crypto";
  name: string;
  enabled: boolean;
  is_sample: boolean;
  instructions: string;
  account_name: string;
  bank_name: string;
  account_number: string;
  network: string;
  wallet_address: string;
  sort_order: number;
};

export default function DonationMethodForm({ method }: { method?: Method }) {
  const [state, action, pending] = useActionState(saveDonationMethod, {} as DonationState);
  const [kind, setKind] = useState<"bank" | "crypto">(method?.kind ?? "crypto");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !method) formRef.current?.reset();
  }, [state.ok, method]);

  return (
    <div className="img-slot">
      <form ref={formRef} action={action} className="auth-form admin-form">
        {method && <input type="hidden" name="id" value={method.id} />}

        <div className="focus-options" role="radiogroup" aria-label="Type of payment method">
          {(
            [
              { v: "bank", l: "Bank transfer" },
              { v: "crypto", l: "Cryptocurrency" },
            ] as const
          ).map((o) => (
            <label key={o.v} className={kind === o.v ? "focus-opt is-on" : "focus-opt"}>
              <input
                type="radio"
                name="kind"
                value={o.v}
                checked={kind === o.v}
                onChange={() => setKind(o.v)}
              />
              {o.l}
            </label>
          ))}
        </div>

        <label>
          Name shown to visitors
          <input
            type="text"
            name="name"
            defaultValue={method?.name ?? ""}
            maxLength={60}
            placeholder={kind === "bank" ? "Bank transfer" : "Bitcoin, Ethereum, USDT…"}
            required
          />
        </label>

        <label>
          Instructions for visitors
          <textarea name="instructions" rows={3} maxLength={600} defaultValue={method?.instructions ?? ""} />
        </label>

        {kind === "bank" ? (
          <>
            <label>
              Account name
              <input type="text" name="account_name" defaultValue={method?.account_name ?? ""} maxLength={200} />
            </label>
            <label>
              Bank name
              <input type="text" name="bank_name" defaultValue={method?.bank_name ?? ""} maxLength={200} />
            </label>
            <label>
              Account number
              <input type="text" name="account_number" defaultValue={method?.account_number ?? ""} maxLength={200} />
            </label>
          </>
        ) : (
          <>
            <label>
              Network
              <input
                type="text"
                name="network"
                defaultValue={method?.network ?? ""}
                maxLength={200}
                placeholder="For example Ethereum (ERC-20)"
              />
            </label>
            <label>
              Wallet address
              <input type="text" name="wallet_address" defaultValue={method?.wallet_address ?? ""} maxLength={200} />
            </label>
          </>
        )}

        <label>
          Order (smaller numbers come first)
          <input type="number" name="sort_order" defaultValue={method?.sort_order ?? 0} required />
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="enabled" defaultChecked={method?.enabled ?? false} />
          <span className="admin-switch" aria-hidden="true" />
          Visible on the public site
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="is_sample" defaultChecked={method?.is_sample ?? true} />
          <span className="admin-switch" aria-hidden="true" />
          These are sample details (not real)
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : method ? "Save changes" : "Add method"}
        </button>
      </form>

      {method && (
        <form action={deleteDonationMethod} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={method.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this payment method?")) e.preventDefault();
            }}
          >
            Delete method
          </button>
        </form>
      )}
    </div>
  );
}