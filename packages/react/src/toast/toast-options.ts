import type { ReactNode } from "react";
import type { ToastVariant } from "@lynstack/gom-core/toast";

/** The one action of a toast. */
interface ToastAction {
  /** The label of the action button, a word or two: "Undo". */
  readonly label: ReactNode;
  /** Called when the user clicks the action, before the toast closes. */
  readonly onClick: () => void;
}

/** The options of `toast`: the text of one toast, its variant, and its one action. */
interface ToastOptions {
  /**
   * What happened, in a few words. It is the toast's accessible name,
   * and the first thing a screen reader announces.
   */
  readonly title: ReactNode;
  /**
   * One more sentence: a detail, or what to do about it. It is rendered
   * under the title, announced after it, and is the toast's accessible
   * description.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The outcome the toast reports. A `warning` and a `destructive` toast
   * stay until the user closes them, and a `destructive` one is
   * announced assertively: it interrupts the screen reader.
   *
   * @default "neutral"
   */
  readonly variant?: ToastVariant | undefined;
  /**
   * The one action of the toast: `label`, the label of its button, and
   * `onClick`, its handler. A click also closes the toast. A toast with
   * an action does not auto-dismiss: it stays until the user closes it.
   */
  readonly action?: ToastAction | undefined;
  /**
   * The identifier of the toast. A toast shown with the `id` of a toast
   * that is still visible replaces it, is announced again, and restarts
   * its timer. When omitted, `toast` generates one.
   */
  readonly id?: string | undefined;
}

/** Where an app puts the toasts: where the width of the screen says, or at the bottom, at the middle, of any screen. */
type ToasterPlacement = "auto" | "bottom";

export type { ToastAction, ToastOptions, ToasterPlacement };
