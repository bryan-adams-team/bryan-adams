"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(), // in the browser: the real current year
    () => 2026                      // during the build: a safe placeholder
  );

  return <>{year}</>;
}