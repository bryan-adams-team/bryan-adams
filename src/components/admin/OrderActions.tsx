"use client";

import { setOrderStatus, deleteOrder } from "@/app/admin/payments/actions";

export default function OrderActions({ id, status }: { id: string; status: string }) {
  const change = (value: string, label: string) => (
    <form action={setOrderStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={value} />
      <button type="submit" className="admin-link">
        {label}
      </button>
    </form>
  );

  return (
    <div className="enq-actions">
      {status !== "confirmed" && change("confirmed", "Confirm payment")}
      {status !== "rejected" && change("rejected", "Reject")}
      {status !== "pending" && change("pending", "Move back to pending")}

      <form action={deleteOrder}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          className="admin-link admin-danger"
          onClick={(e) => {
            if (!window.confirm("Delete this payment and its proof image?")) e.preventDefault();
          }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}