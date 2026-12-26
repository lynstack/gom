"use client";

import { dismiss, hasToaster, nextId, show } from "./toast-store.ts";
import type { ToastOptions } from "./toast-options.ts";

/**
 * Shows a toast in the `Toaster` of the page, and returns its `id`. With
 * the `id` of a toast that is still visible, it replaces that toast. It
 * does not move focus. With no `Toaster` mounted it shows nothing, and
 * warns about it in development. Call it in the browser, from an event
 * handler or an effect: it cannot run on the server. The toast is in the
 * DOM a microtask after the call returns, not within it: Ark UI renders
 * a toast synchronously, which React refuses from inside an effect.
 */
function toast(options: ToastOptions): string {
  const id = options.id ?? nextId();
  if (hasToaster()) {
    queueMicrotask(() => {
      show(id, options);
    });
  }
  return id;
}

/**
 * Dismisses the toast with this `id`, and does nothing when there is
 * none. With no `id`, dismisses every toast and drops the queued ones:
 * call it when a page unmounts. Like `toast`, it takes effect a
 * microtask after the call returns.
 */
function dismissToast(id?: string): void {
  queueMicrotask(() => {
    dismiss(id);
  });
}

export { dismissToast, toast };
