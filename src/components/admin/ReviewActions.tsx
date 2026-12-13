"use client";

import { setReviewStatus, deleteReview } from "@/app/admin/reviews/actions";

export default function ReviewActions({ id, status }: { id: string; status: string }) {
  return (
    <div className="enq-actions">
      {status !== "approved" && (
        <form action={setReviewStatus}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="approved" />
          <button type="submit" className="admin-link">
            Approve
          </button>
        </form>
      )}

      {status !== "rejected" && (
        <form action={setReviewStatus}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="rejected" />
          <button type="submit" className="admin-link">
            Reject
          </button>
        </form>
      )}

      {status !== "pending" && (
        <form action={setReviewStatus}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="pending" />
          <button type="submit" className="admin-link">
            Move back to pending
          </button>
        </form>
      )}

      <form action={deleteReview}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          className="admin-link admin-danger"
          onClick={(e) => {
            if (!window.confirm("Delete this review? This cannot be undone.")) e.preventDefault();
          }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}