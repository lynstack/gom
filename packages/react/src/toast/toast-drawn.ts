/**
 * What each toast is drawn with that Ark UI does not hold: its variant,
 * its action, its time, and whether it was read to a screen reader.
 */
import type { Politeness } from "@lynstack/gom-core/announce";
import type { ToastVariant } from "@lynstack/gom-core/toast";

import type { ToastOptions } from "./toast-options.ts";

/** What a toast is drawn with that Ark UI does not hold, and whether it was read to a screen reader. */
interface Drawn {
  readonly action: ToastOptions["action"];
  read: boolean;
  /** How long it stays, in ms. */
  readonly time: number;
  readonly variant: ToastVariant;
}

/** What each toast is drawn with, by its id. */
const drawn = new Map<string, Drawn>();

/** Keeps what the toast `id` is drawn with, as one that was not read yet. */
function draw(id: string, shown: Omit<Drawn, "read">): void {
  drawn.set(id, { ...shown, read: false });
}

/** Forgets what the toast `id` is drawn with, or every toast when no `id` is given. */
function forget(id?: string): void {
  if (id === undefined) {
    drawn.clear();
  } else {
    drawn.delete(id);
  }
}

/** How long the toast `id` was told to stay, in ms, when it is drawn. */
function timeOfDrawn(id: string): number | undefined {
  return drawn.get(id)?.time;
}

/** What the toast `id` is drawn with: its variant, and its action when it has one. */
function drawnOf(id: string): Pick<Drawn, "action" | "variant"> {
  return drawn.get(id) ?? { action: undefined, variant: "neutral" };
}

/**
 * How the toast `id` is read to a screen reader, when it has not been
 * read since it was last shown: `assertive` for a failure. Nothing when
 * it has, so that a toast is read once however often it is drawn.
 */
function politenessOnce(id: string): Politeness | undefined {
  const shown = drawn.get(id);
  if (shown === undefined || shown.read) {
    return undefined;
  }
  shown.read = true;
  return shown.variant === "destructive" ? "assertive" : "polite";
}

export { draw, drawnOf, forget, politenessOnce, timeOfDrawn };
