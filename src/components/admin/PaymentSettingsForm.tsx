"use client";

import { useActionState } from "react";
import { savePaymentSettings, type PaymentSettingsState } from "@/app/admin/payments/actions";

type Props = {
  enabled: boolean;
  isSample: boolean;
  accountName: string;
  bankName: string;
  accountNumber: string;
  instructions: string;
  thanks: string;
};

export default function PaymentSettingsForm(p: Props) {
  const [state, action, pending] = useActionState(savePaymentSettings, {} as PaymentSettingsState);

  return (
    <form action={action} className="auth-form admin-form">
      <label className="admin-toggle">
        <input type="checkbox" name="enabled" defaultChecked={p.enabled} />
        <span className="admin-switch" aria-hidden="true" />
        Payments are open (shows “Pay now” on the tiers)
      </label>
      <label className="admin-toggle">
        <input type="checkbox" name="is_sample" defaultChecked={p.isSample} />
        <span className="admin-switch" aria-hidden="true" />
        These are sample details (not real)
      </label>

      <label>
        Account name
        <input type="text" name="account_name" defaultValue={p.accountName} maxLength={200} />
      </label>
      <label>
        Bank name
        <input type="text" name="bank_name" defaultValue={p.bankName} maxLength={200} />
      </label>
      <label>
        Account number
        <input type="text" name="account_number" defaultValue={p.accountNumber} maxLength={200} />
      </label>
      <label>
        Instruction for visitors
        <textarea name="instructions" rows={3} maxLength={600} defaultValue={p.instructions} />
      </label>
      <label>
        Thank-you message (shown after you confirm a payment)
        <textarea name="thanks_message" rows={3} maxLength={600} defaultValue={p.thanks} />
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && <p className="img-ok">Saved.</p>}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Saving…" : "Save payment details"}
      </button>
    </form>
  );
}