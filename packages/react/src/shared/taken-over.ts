"use client";

import { useSyncExternalStore } from "react";

/** Nothing outside React changes whether the server drew the page. */
function subscribe(): () => void {
  return (): void => undefined;
}

/**
 * Whether this draw takes over what the server drew: React draws once
 * so at hydration, then again at once as the browser's own. What a
 * component does only for what appears later, saying its words or
 * taking the focus, it leaves undone in the effect of a draw that this
 * is true of: what the server drew is read where it stands, as the page
 * is.
 */
function useTakenOver(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );
}

export { useTakenOver };
