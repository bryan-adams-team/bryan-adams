"use client";

import { useActionState, useEffect, useRef } from "react";
import { savePlatform, deletePlatform, type ContactState } from "@/app/admin/contact/actions";

type Props = {
  platform?: { id: string; name: string; url: string; enabled: boolean };
};

export default function PlatformForm({ platform }: Props) {
  const [state, action, pending] = useActionState(savePlatform, {} as ContactState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !platform) formRef.current?.reset();
  }, [state.ok, platform]);

  return (
    <div className="img-slot">
      <form ref={formRef} action={action} className="auth-form admin-form">
        {platform && <input type="hidden" name="id" value={platform.id} />}

        <label>
          Platform name
          <input
            type="text"
            name="name"
            defaultValue={platform?.name ?? ""}
            maxLength={60}
            placeholder="Telegram, Zangi, Instagram, TikTok…"
            required
          />
        </label>

        <label>
          Profile or contact link
          <input
            type="url"
            name="url"
            defaultValue={platform?.url ?? ""}
            placeholder="https://…"
            required
          />
        </label>

        <label className="admin-toggle">
          <input type="checkbox" name="enabled" defaultChecked={platform?.enabled ?? false} />
          <span className="admin-switch" aria-hidden="true" />
          Visible on the public site
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : platform ? "Save changes" : "Add platform"}
        </button>
      </form>

      {platform && (
        <form action={deletePlatform} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={platform.id} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Delete this platform?")) e.preventDefault();
            }}
          >
            Delete platform
          </button>
        </form>
      )}
    </div>
  );
}