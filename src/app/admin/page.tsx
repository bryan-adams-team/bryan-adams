import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  const { user } = await requireAdmin();

  return (
    <div className="auth-card">
      <h1>Dashboard</h1>
      <p>You are signed in as {user.email}.</p>
      <p>
        <Link href="/admin/shows" className="hero-primary">
          Manage shows
        </Link>
      </p>
      <p>
        <Link href="/admin/images" className="hero-secondary">
          Manage images
        </Link>
      </p>
      <p>
        <Link href="/admin/contact" className="hero-secondary">
          Contact settings
        </Link>
      </p>
      <p>
        <Link href="/admin/enquiries" className="hero-secondary">
          Enquiries
        </Link>
      </p>
      <p>
        <Link href="/admin/about" className="hero-secondary">
          About page
        </Link>
      </p>
      <p>
        <Link href="/admin/donations" className="hero-secondary">
          Donations
        </Link>
      </p>
      <p>
        <Link href="/admin/content" className="hero-secondary">
          Site text
        </Link>
      </p>`
      <form action={logout}>
        <button type="submit" className="hero-secondary auth-logout">
          Sign out
        </button>
        <p>
          <Link href="/admin/reviews" className="hero-secondary">
            Reviews
          </Link>
        </p>
        <p>
          <Link href="/admin/membership" className="hero-secondary">
            Membership tiers
          </Link>
        </p>

        <p>
          <Link href="/admin/payments" className="hero-secondary">
            Payments
          </Link>
        </p>

        <p>
          <Link href="/admin/gifts" className="hero-secondary">
            Gifts
          </Link>
        </p>
        
        <p>
          <Link href="/admin/community" className="hero-secondary">
            Community requests
          </Link>
        </p>
      </form>
    </div>
  );
}

export default function AdminPage() {
  return (
    <section className="auth-wrap">
      <Suspense fallback={<p>Loading…</p>}>
        <AdminContent />
      </Suspense>
    </section>
  );
}