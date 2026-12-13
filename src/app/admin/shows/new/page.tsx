import type { Metadata } from "next";
import AdminGuard from "@/components/admin/AdminGuard";
import ShowForm from "@/components/admin/ShowForm";
import { createShow } from "../actions";

export const metadata: Metadata = {
  title: "Add show",
  robots: { index: false, follow: false },
};

export default function NewShowPage() {
  return (
    <section className="admin-wrap">
      <div className="auth-card admin-card">
        <h1>Add show</h1>
        <AdminGuard>
          <ShowForm action={createShow} submitLabel="Save show" />
        </AdminGuard>
      </div>
    </section>
  );
}