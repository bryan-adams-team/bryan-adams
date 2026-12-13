"use client";

import { setCommunityStatus, deleteCommunityRequest } from "@/app/admin/community/actions";

export default function CommunityActions({ id, status }: { id: string; status: string }) {
  return (
    <div className="enq-actions">
      <form action={setCommunityStatus}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value={status === "added" ? "new" : "added"} />
        <button type="submit" className="admin-link">
          {status === "added" ? "Move back to waiting" : "Mark as added to the group"}
        </button>
      </form>

      <form action={deleteCommunityRequest}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          className="admin-link admin-danger"
          onClick={(e) => {
            if (!window.confirm("Delete this request?")) e.preventDefault();
          }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}