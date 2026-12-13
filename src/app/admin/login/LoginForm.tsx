"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

const initial: LoginState = {};

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <form action={action} className="auth-form">
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>

      <label>
        Password
        <input type="password" name="password" autoComplete="current-password" required />
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}