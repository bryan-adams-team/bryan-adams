"use client";

import { deleteShow } from "@/app/admin/shows/actions";

export default function DeleteShowButton({ id }: { id: string }) {
  return (
    <form action={deleteShow}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="admin-link admin-danger"
        onClick={(e) => {
          if (!window.confirm("Delete this show? This cannot be undone.")) {
            e.preventDefault();
          }
        }}
      >
        Delete
      </button>
    </form>
  );
}