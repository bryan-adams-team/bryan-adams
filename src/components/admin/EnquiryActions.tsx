"use client";

import { setRead, deleteEnquiry } from "@/app/admin/enquiries/actions";

export default function EnquiryActions({ id, read }: { id: string; read: boolean }) {
  return (
    <div className="enq-actions">
      <form action={setRead}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="read" value={String(!read)} />
        <button type="submit" className="admin-link">
          {read ? "Mark as unread" : "Mark as read"}
        </button>
      </form>

      <form action={deleteEnquiry}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          className="admin-link admin-danger"
          onClick={(e) => {
            if (!window.confirm("Delete this enquiry? This cannot be undone.")) {
              e.preventDefault();
            }
          }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}