import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";

async function Check({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Check>{children}</Check>
    </Suspense>
  );
}