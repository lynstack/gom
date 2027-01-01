import type { ReactNode, Ref } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** The props of a Sheet: whether it is open, its text, and your content. */
interface SheetProps extends DataAttributes {
  /**
   * Whether the sheet is open. The sheet is controlled: it renders what
   * this says, and has no state of its own.
   */
  readonly open: boolean;
  /**
   * Called with `false` when the user closes the sheet, by dragging it
   * down, with the close button, with Escape or with a click on the
   * backdrop. Set `open` from it. A sheet that was dragged down while
   * `open` stays `true` slides back up.
   */
  readonly onOpenChange: (open: boolean) => void;
  /**
   * The title of the sheet, rendered as an `<h2>`. It is the sheet's
   * accessible name.
   */
  readonly title: ReactNode;
  /**
   * What the user must know to answer, rendered under the title. It is
   * the sheet's accessible description. When it is omitted, or a value
   * React renders nothing for, the sheet has none.
   */
  readonly description?: ReactNode | undefined;
  /** The accessible name of the close button. */
  readonly closeLabel: string;
  /**
   * Returns the element that receives focus when the sheet opens, such
   * as the field to type in. When it is omitted or returns `null`, the
   * sheet itself receives focus, so that a key the user was pressing
   * activates nothing.
   */
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  /**
   * Returns the element that receives focus when the sheet closes, such as
   * the text the user was editing. When it is omitted or returns `null`,
   * focus returns to the element that had it when the sheet opened.
   */
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  /**
   * Whether a click on the backdrop closes the sheet. With `false`, for
   * work that a stray click would lose, a drag down, the close button
   * and Escape still close it.
   *
   * @default true
   */
  readonly closeOnOutsideClick?: boolean | undefined;
  /**
   * Called with the `keydown` event of Escape before the sheet closes on
   * it, for a control inside that Escape cancels. Call its
   * `preventDefault()` to keep the sheet open.
   */
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  /**
   * The ARIA role of the sheet. Use `alertdialog` for a message that
   * interrupts and must be answered, such as the confirmation before
   * something is deleted, and pass `initialFocus` with it: the least
   * destructive action.
   *
   * @default "dialog"
   */
  readonly role?: "alertdialog" | "dialog" | undefined;
  /** A `SheetBody`, a `SheetFooter`, or both. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the sheet, such as a minimum height. The
   * width is set by the recipe.
   */
  readonly className?: string | undefined;
  /**
   * The `id` of the sheet. When omitted, the sheet generates one. The
   * title and the description name and describe the sheet either way.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the sheet, a `<div>`. It is `null` while the sheet is
   * closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

export type { SheetProps };
