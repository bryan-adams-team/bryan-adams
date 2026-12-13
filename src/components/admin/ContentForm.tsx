"use client";

import { useActionState } from "react";
import { saveContent, type ContentState } from "@/app/admin/content/actions";

type FieldView = { key: string; label: string; value: string; multiline?: boolean };

export default function ContentForm({
  group,
  title,
  fields,
}: {
  group: string;
  title: string;
  fields: FieldView[];
}) {
  const [state, action, pending] = useActionState(saveContent, {} as ContentState);

  return (
    <div className="img-slot" style={{ marginBottom: 28 }}>
      <h2>{title}</h2>
      <form action={action} className="auth-form admin-form">
        <input type="hidden" name="group" value={group} />

        {fields.map((f) => (
          <label key={f.key}>
            {f.label}
            {f.multiline ? (
              <textarea name={f.key} rows={3} maxLength={2000} defaultValue={f.value} />
            ) : (
              <input type="text" name={f.key} maxLength={2000} defaultValue={f.value} />
            )}
          </label>
        ))}

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : "Save this section"}
        </button>
      </form>
    </div>
  );
}