"use client";
// Renders the current year in the browser, so it updates by itself every January.
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
