"use client";

import { useActionState } from "react";
import { joinCommunity, type JoinState } from "@/app/community/actions";
import CopyButton from "@/components/CopyButton";
import PlatformIcon from "@/components/PlatformIcon";

export type CommunityLabels = {
  name: string;
  word: string;
  hint: string;
  submit: string;
  sending: string;
  doneTitle: string;
  doneText: string;
  yourWord: string;
  noPlatforms: string;
};

type Props = {
  labels: CommunityLabels;
  platforms: { id: string; name: string; url: string }[];
};

export default function CommunityForm({ labels, platforms }: Props) {
  const [state, action, pending] = useActionState(joinCommunity, {} as JoinState);

  if (state.ok) {
    return (
      <div className="contact-done" role="status">
        <h3>{labels.doneTitle}</h3>
        <p>{labels.doneText}</p>

        {state.word && (
          <div className="don-row cm-word">
            <div className="don-row-text">
              <span className="don-label">{labels.yourWord}</span>
              <span className="don-value">{state.word}</span>
            </div>
            <CopyButton value={state.word} ariaLabel="Copy your word" />
          </div>
        )}

        {platforms.length > 0 ? (
          <ul className="contact-platforms">
            {platforms.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  <PlatformIcon name={p.name} url={p.url} />
                  <span>{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>{labels.noPlatforms}</p>
        )}
      </div>
    );
  }

  return (
    <form action={action} className="auth-form">
      <label>
        {labels.name}
        <input type="text" name="name" maxLength={80} autoComplete="name" required />
      </label>

      <label>
        {labels.word}
        <input type="text" name="word" minLength={3} maxLength={40} autoComplete="off" required />
      </label>
      <p className="cm-hint">{labels.hint}</p>

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="new-password" />
        </label>
      </div>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" className="hero-primary" disabled={pending}>
        {pending ? labels.sending : labels.submit}
      </button>
    </form>
  );
}