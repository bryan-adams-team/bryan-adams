"use client";

import { useState } from "react";
import { FaRegCopy, FaCheck } from "react-icons/fa6";

type Props = { value: string; ariaLabel?: string; label?: string };

export default function CopyButton({ value, ariaLabel, label = "Copy" }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Older browsers: fall back to a hidden text box
      const box = document.createElement("textarea");
      box.value = value;
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      try {
        document.execCommand("copy");
      } catch {
        // nothing more we can do
      }
      document.body.removeChild(box);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      className={copied ? "copy-btn is-copied" : "copy-btn"}
      onClick={copy}
      aria-label={ariaLabel ?? `${label}: ${value}`}
    >
      {copied ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}