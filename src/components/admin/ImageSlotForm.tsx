"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import {
  saveSiteImage,
  removeSiteImage,
  type ImageFormState,
} from "@/app/admin/images/actions";

type Props = {
  slot: string;
  label: string;
  current?: { url: string; alt: string; credit: string; focus: number };
};

export default function ImageSlotForm({ slot, label, current }: Props) {
  const [state, action, pending] = useActionState(saveSiteImage, {} as ImageFormState);
  const [showDetails, setShowDetails] = useState(Boolean(current?.alt || current?.credit));
  const [focus, setFocus] = useState(current?.focus ?? 50);

  return (
    <div className="img-slot">
      <h2>{label}</h2>

      {current ? (
        <div className="img-slot-preview">
          <Image
            src={current.url}
            alt={current.alt}
            width={640}
            height={220}
            style={{
              width: "100%",
              height: 220,
              objectFit: "cover",
              objectPosition: `50% ${focus}%`,
            }}
          />
          <p>Preview of how the photo is cropped.</p>
        </div>
      ) : (
        <p className="admin-loading">No photo yet.</p>
      )}

      <form action={action} className="auth-form admin-form">
        <input type="hidden" name="slot" value={slot} />

        <label>
          {current
            ? "New photo (leave empty to keep the current one)"
            : "Photo (JPG, PNG or WebP, up to 8 MB)"}
          <input
            type="file"
            name="file"
            accept="image/jpeg,image/png,image/webp"
            required={!current}
          />
        </label>

        <div role="radiogroup" aria-label="Which part of the photo should stay visible?">
          <p className="focus-title">Which part of the photo should stay visible?</p>
          <div className="focus-options">
            {[
              { v: 0, l: "Top (head)" },
              { v: 50, l: "Middle" },
              { v: 100, l: "Bottom" },
            ].map((o) => (
              <label key={o.v} className={focus === o.v ? "focus-opt is-on" : "focus-opt"}>
                <input
                  type="radio"
                  name="focus"
                  value={o.v}
                  checked={focus === o.v}
                  onChange={() => setFocus(o.v)}
                />
                {o.l}
              </label>
            ))}
          </div>
        </div>

        <label className="admin-toggle">
          <input
            type="checkbox"
            checked={showDetails}
            onChange={(e) => setShowDetails(e.target.checked)}
          />
          <span className="admin-switch" aria-hidden="true" />
          Add description and credit
        </label>

        {showDetails && (
          <>
            <label>
              Short description (optional)
              <input type="text" name="alt" defaultValue={current?.alt ?? ""} maxLength={160} />
            </label>
            <label>
              Credit line (optional)
              <input
                type="text"
                name="credit"
                defaultValue={current?.credit ?? ""}
                maxLength={160}
                placeholder="Photo: Photographer name"
              />
            </label>
          </>
        )}

        <label className="admin-check">
          <input type="checkbox" name="permission" />
          I have permission to use this photo (needed for new uploads)
        </label>

        {state.error && (
          <p className="auth-error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && <p className="img-ok">Saved.</p>}

        <button type="submit" className="hero-primary" disabled={pending}>
          {pending ? "Saving…" : current ? "Save changes" : "Upload photo"}
        </button>
      </form>

      {current && (
        <form action={removeSiteImage} style={{ marginTop: 16 }}>
          <input type="hidden" name="slot" value={slot} />
          <button
            type="submit"
            className="admin-link admin-danger"
            onClick={(e) => {
              if (!window.confirm("Remove this photo from the site?")) e.preventDefault();
            }}
          >
            Remove photo
          </button>
        </form>
      )}
    </div>
  );
}