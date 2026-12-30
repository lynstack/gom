"use client";

import { createToaster } from "@ark-ui/react/toast";

import type { ToastOptions, ToasterPlacement } from "./toast-options.ts";
import { draw, forget, timeOfDrawn } from "./toast-drawn.ts";
import { warnInDevelopment } from "#src/shared/dev-warning.ts";

/** The toasts as Ark UI holds them, with the time of each. */
type Toasts = ReturnType<typeof createToaster>;

/** How many toasts are open at most: another waits until one leaves. */
const OPEN_AT_MOST = 6;

/** Where the oldest toast is among those in the page: the last. */
const LAST = -1;

/** How long a toast that leaves by itself stays, in ms. */
const STAYS_MS = 6000;

/** How far each toast is from the next, in px. */
const GAP_PX = 8;

/** How long a toast takes to leave, in ms: it is in the page until then. */
const LEAVES_MS = 140;

/** A screen at whose bottom the toasts stand, at the end: a narrower one has them at the top. */
const WIDE = "(min-width: 40rem)";

/** Finds the place the toasts stand in, which a `Toaster` draws and marks. */
const PLACE = "[data-gom-toaster]";

/** The type of Ark UI for each variant, by which it orders the toasts that wait: a failure first. */
const TYPES = {
  destructive: "error",
  neutral: "info",
  success: "success",
  warning: "warning",
} as const;

/** Each `Toaster` in the page, in the order they were drawn: the first one shows the toasts. */
const toasters: object[] = [];

/** What is called when the first `Toaster` is another, and when the toasts that show change. */
const watchers = new Set<() => void>();

/** The ids of the toasts that show, and of those that are leaving. */
const open = new Set<string>();
const leaving = new Set<string>();

/**
 * What the page holds: how many times `toast` was called, and the
 * toasts, while a `Toaster` of this copy of the library is in the page.
 */
const page: { calls: number; toasts: Toasts | undefined } = {
  calls: 0,
  toasts: undefined,
};

/** The place the toasts stand in, when a `Toaster` has drawn it. */
function placeInPage(): Element | undefined {
  return document.querySelector(PLACE) ?? undefined;
}

/** Forgets every toast: none shows when no `Toaster` is in the page. */
function empty(): void {
  page.toasts = undefined;
  forget();
  open.clear();
  leaving.clear();
}

/** The place of Ark UI for `placement`: `auto` is the bottom, at the end, of a screen 640 px wide or more, and the top of a narrower one. */
function placeFor(
  placement: ToasterPlacement,
): "bottom" | "bottom-end" | "top" {
  if (placement === "bottom") {
    return "bottom";
  }
  return matchMedia(WIDE).matches ? "bottom-end" : "top";
}

/**
 * The toasts of a page that has its first `Toaster`, which stand where
 * its `placement` says, as the screen is now. More than one stand in a
 * pile, which Ark UI spreads under the pointer and the focus, and
 * closes up when both have left. None when another copy of the library
 * has drawn its place in the page: that copy shows its own.
 */
function toastsOfPage(placement: ToasterPlacement): Toasts | undefined {
  return placeInPage() === undefined
    ? createToaster({
        gap: GAP_PX,
        max: OPEN_AT_MOST,
        overlap: true,
        placement: placeFor(placement),
        removeDelay: LEAVES_MS,
      })
    : undefined;
}

/** Tells each `Toaster` that the first of them may be another, and each toast that those that show have changed. */
function tell(): void {
  for (const watcher of watchers) {
    watcher();
  }
}

/** What is logged in development for a `Toaster` that is not the first of its page. */
const SECOND_TOASTER =
  "Gốm: a second Toaster is in the page. It draws nothing while the first is there: draw one Toaster, in the layout.";

/** What is logged in development for a toast that no `Toaster` shows. */
const NO_TOASTER =
  "Gốm: toast() was called with no Toaster of this copy of the library in the page, so nothing shows. Draw one Toaster, in the layout.";

/**
 * Says that `toaster`, a `Toaster`, is in the page, with the `placement`
 * its toasts take when it is the first, and gives what says
 * that it has left. The first one in the page shows the toasts; when it
 * leaves, the next one does; when the last one leaves, so do the toasts.
 */
function claim(toaster: object, placement: ToasterPlacement): () => void {
  if (toasters.length === 0) {
    page.toasts = toastsOfPage(placement);
  } else {
    warnInDevelopment(SECOND_TOASTER);
  }
  toasters.push(toaster);
  tell();
  return (): void => {
    toasters.splice(toasters.indexOf(toaster), 1);
    if (toasters.length === 0) {
      empty();
    }
    tell();
  };
}

/**
 * Calls `watcher` when the first `Toaster` of the page may be another,
 * and when a toast shows, starts to leave or has left, and gives what
 * stops it.
 */
function watch(watcher: () => void): () => void {
  watchers.add(watcher);
  return (): void => {
    watchers.delete(watcher);
  };
}

/** The toasts that `toaster` shows: all of them for the first `Toaster` of the page, and none for another. */
function toastsOf(toaster: object): Toasts | undefined {
  return toasters[0] === toaster ? page.toasts : undefined;
}

/** Follows the toast `id` as Ark UI shows it, lets it leave, and takes it out of the page. */
function follow(id: string, status: string): void {
  if (status === "visible") {
    open.add(id);
  } else {
    open.delete(id);
    leaving.delete(id);
  }
  if (status === "dismissing") {
    leaving.add(id);
  }
  if (status === "unmounted") {
    forget(id);
  }
  tell();
}

/**
 * Whether the button that closes every toast shows after the toast
 * `id`: `open` while two or more toasts show, and `closed` while fewer
 * do and the rest are leaving. Nothing when `id` is not the oldest toast
 * in the page, or is the only one: the button is not drawn there.
 */
function clearStateAfter(id: string): "closed" | "open" | undefined {
  const all = page.toasts?.getVisibleToasts() ?? [];
  if (all.length <= 1 || all.at(LAST)?.id !== id) {
    return undefined;
  }
  return open.size > 1 ? "open" : "closed";
}

/** Spreads the pile of the toasts, as the pointer on it does. */
function spread(): void {
  page.toasts?.expand();
}

/**
 * Closes every toast that shows. Those that wait are kept, and show
 * once there is room.
 */
function dismissShown(): void {
  for (const id of open) {
    page.toasts?.dismiss(id);
  }
}

/**
 * How long the toast `id` stays once `options` show it, in ms: until it
 * is closed when it is something to notice, a failure, or holds an
 * action, and 6 seconds otherwise. Ark UI starts the time of a toast
 * again only when the time it is given changes, so a toast that takes
 * the place of one with the same time is given 1 ms more or less.
 */
function timeOf(id: string, options: ToastOptions): number {
  if (
    options.variant === "warning" ||
    options.variant === "destructive" ||
    options.action !== undefined
  ) {
    return Number.POSITIVE_INFINITY;
  }
  return timeOfDrawn(id) === STAYS_MS ? STAYS_MS + 1 : STAYS_MS;
}

/**
 * Keeps what the toast `id` is drawn with, and counts it among those that
 * show when there is room for it. One that is leaving is taken out
 * first. It gives how long the toast stays.
 */
function keep(id: string, options: ToastOptions): number {
  const { action, variant = "neutral" } = options;
  // Ark UI shows nothing for the id of a toast that is leaving.
  if (leaving.delete(id)) {
    page.toasts?.remove(id);
    forget(id);
  }
  const time = timeOf(id, options);
  draw(id, { action, time, variant });
  if (open.size + leaving.size < OPEN_AT_MOST) {
    open.add(id);
  }
  return time;
}

/** Counts one more call of `toast`, and gives the `id` of a toast that the app gave none. */
function nextId(): string {
  page.calls += 1;
  return `toast-${page.calls}`;
}

/** Whether a `Toaster` of this copy of the library shows the toasts: one that warns in development when none does. */
function hasToaster(): boolean {
  if (page.toasts === undefined) {
    warnInDevelopment(NO_TOASTER);
    return false;
  }
  return true;
}

/**
 * Shows the toast `id` as `options` say, in the `Toaster` of the page,
 * or in place of the toast that has that `id` and still shows. Nothing
 * when the `Toaster` has left the page.
 */
function show(id: string, options: ToastOptions): void {
  const { toasts } = page;
  if (toasts === undefined) {
    return;
  }
  const { variant = "neutral" } = options;
  toasts.create({
    description: options.description,
    duration: keep(id, options),
    id,
    onStatusChange: (details: { readonly status: string }) => {
      follow(id, details.status);
    },
    title: options.title,
    type: TYPES[variant],
  });
}

/** Closes the toast `id`, or with no `id` every toast, those that wait too. */
function dismiss(id?: string): void {
  page.toasts?.dismiss(id);
}

export {
  claim,
  clearStateAfter,
  dismiss,
  dismissShown,
  hasToaster,
  nextId,
  show,
  spread,
  toastsOf,
  watch,
};
export type { Toasts };
