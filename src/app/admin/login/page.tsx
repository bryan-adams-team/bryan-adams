import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="auth-wrap">
      <div className="auth-card">
        <h1>Admin sign in</h1>
        <p>Only the site administrator can sign in here.</p>
        <LoginForm />
      </div>
    </section>
  );
}