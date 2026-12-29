"use client";

import type { ReactNode, Ref } from "react";
import { useCallback, useEffect, useId, useState } from "react";
import { Drawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import { sheetRecipe } from "@lynstack/gom-core/sheet";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { SheetWindow } from "./sheet-window.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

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

/**
 * Lets go of the sheet whose `id` is `content`, when a pull left it
 * where the finger did: it then slides back up. Ark UI's Drawer does so
 * itself only for a sheet that tells no one of the pull, and forgets a
 * pull when the pointer is cancelled, which is what it is told here.
 */
function letGo(content: string): void {
  const sheet = document.querySelector<HTMLElement>(`[id="${content}"]`);
  if (sheet?.dataset["dragging"] !== undefined) {
    document.dispatchEvent(new PointerEvent("pointercancel"));
  }
}

/**
 * Gives what a Sheet calls when it asks the app to close it. An app that
 * was asked and keeps `open` has the sheet whose `id` is `content` back
 * where it rests, if a pull had moved it.
 */
function useSlideBack(content: string, open: boolean): () => void {
  const [asked, setAsked] = useState(0);

  useEffect(() => {
    if (asked > 0 && open) {
      letGo(content);
    }
  }, [asked, content, open]);

  // Draws the sheet again with what the app answers.
  return useCallback(() => {
    setAsked((times: number) => times + 1);
  }, []);
}

/**
 * A bottom sheet: a modal dialog that slides up from the bottom edge of
 * the viewport, as wide as the viewport up to 640 px, and that the user
 * drags down to close. While it is open, the page behind it cannot be
 * clicked, scrolled or reached with the keyboard. When it closes, focus
 * returns to the element that had it. It is in the DOM only while it is
 * open.
 */
function Sheet(props: SheetProps): ReactNode {
  const { closeOnOutsideClick = true, initialFocus, onOpenChange } = props;
  const own = useId();
  const content = props.id ?? own;
  const asked = useSlideBack(content, props.open);
  const classNames = sheetRecipe({ classNames: { content: props.className } });

  return (
    <Drawer.Root
      closeOnInteractOutside={closeOnOutsideClick}
      finalFocusEl={props.finalFocus}
      ids={{ content }}
      initialFocusEl={() =>
        initialFocus?.() ??
        document.querySelector<HTMLElement>(`[id="${content}"]`)
      }
      lazyMount
      onEscapeKeyDown={props.onEscapeKeyDown}
      onOpenChange={(details: { readonly open: boolean }) => {
        // Ark UI's Drawer tells of a close twice: when a person asks for
        // it, and again once the sheet has left.
        if (details.open !== props.open) {
          asked();
          onOpenChange(details.open);
        }
      }}
      open={props.open}
      role={props.role ?? "dialog"}
      unmountOnExit
    >
      <Portal>
        <Drawer.Backdrop className={classNames.backdrop} />
        <SheetWindow
          app={dataAttributesOf(props)}
          classNames={classNames}
          closeLabel={props.closeLabel}
          description={props.description}
          title={props.title}
          windowRef={props.ref}
        >
          {props.children}
        </SheetWindow>
      </Portal>
    </Drawer.Root>
  );
}

export { Sheet };
export type { SheetProps };
