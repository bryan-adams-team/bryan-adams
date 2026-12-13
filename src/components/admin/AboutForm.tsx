"use client";

import { useActionState } from "react";
import { saveAbout, type AboutState } from "@/app/admin/about/actions";

export default function AboutForm({ heroText, body }: { heroText: string; body: string }) {
  const [state, action, pending] = useActionState(saveAbout, {} as AboutState);

  return (
    <form action={action} className="auth-form admin-form">
      <label>
        Intro line under the page title
        <textarea name="hero_text" rows={3} maxLength={300} defaultValue={heroText} />
      </label>

      <label>
        Biography (leave a blank line between paragraphs)
        <textarea name="body" rows={12} maxLength={8000} defaultValue={body} />
      </label>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && <p className="img-ok">Saved.</p>}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? "Saving…" : "Save biography"}
      </button>
    </form>
  );
}