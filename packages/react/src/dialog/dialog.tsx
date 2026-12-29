"use client";

import type { ReactNode, Ref } from "react";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { DialogSize } from "@lynstack/gom-core/dialog";
import { Portal } from "@ark-ui/react/portal";
import { dialogRecipe } from "@lynstack/gom-core/dialog";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { DialogWindow } from "./dialog-window.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Dialog: whether it is open, its text, and your content. */
interface DialogProps extends DataAttributes {
  /**
   * Whether the dialog is open. The dialog is controlled: it renders
   * what this says, and has no state of its own.
   */
  readonly open: boolean;
  /**
   * Called with `false` when the user closes the dialog, with the close
   * button, with Escape or with a click on the backdrop. Set `open` from
   * it.
   */
  readonly onOpenChange: (open: boolean) => void;
  /**
   * The title of the dialog, rendered as an `<h2>`. It is the dialog's
   * accessible name.
   */
  readonly title: ReactNode;
  /**
   * What the user must know to answer, rendered under the title. It is
   * the dialog's accessible description. When it is omitted, or a value
   * React renders nothing for, the dialog has none.
   */
  readonly description?: ReactNode | undefined;
  /** The accessible name of the close button. */
  readonly closeLabel: string;
  /**
   * Returns the element that receives focus when the dialog opens, such
   * as the field to type in. When it is omitted or returns `null`, the
   * window itself receives focus, so that a key the user was pressing
   * activates nothing.
   */
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  /**
   * Returns the element that receives focus when the dialog closes, such as
   * the text the user was editing. When it is omitted or returns `null`,
   * focus returns to the element that had it when the dialog opened.
   */
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  /**
   * The maximum width of the window: 384 px for `sm`, 448 px for `md`,
   * 640 px for `lg`. The window is never wider than the viewport less
   * 16 px at each side.
   *
   * @default "md"
   */
  readonly size?: DialogSize | undefined;
  /**
   * Whether a click on the backdrop closes the dialog. With `false`, for
   * work that a stray click would lose, the close button and Escape
   * still close it.
   *
   * @default true
   */
  readonly closeOnOutsideClick?: boolean | undefined;
  /**
   * Called with the `keydown` event of Escape before the dialog closes on
   * it, for a control inside that Escape cancels. Call its
   * `preventDefault()` to keep the dialog open.
   */
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  /**
   * The ARIA role of the window. Use `alertdialog` for a message that
   * interrupts and must be answered, such as the confirmation before
   * something is deleted, and pass `initialFocus` with it: the least
   * destructive action.
   *
   * @default "dialog"
   */
  readonly role?: "alertdialog" | "dialog" | undefined;
  /** A `DialogBody`, a `DialogFooter`, or both. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the window, such as a minimum height.
   * The width is set by `size`.
   */
  readonly className?: string | undefined;
  /**
   * The `id` of the window. When omitted, the dialog generates one. The
   * title and the description name and describe the window either way.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the window, a `<div>`. It is `null` while the dialog is
   * closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * A modal dialog: a window in the middle of the viewport, for a question
 * to answer or a short task. While it is open, the page behind it cannot
 * be clicked, scrolled or reached with the keyboard. When it closes,
 * focus returns to the element that had it. It is in the DOM only while
 * it is open.
 */
function Dialog(props: DialogProps): ReactNode {
  const { closeOnOutsideClick = true, initialFocus, onOpenChange } = props;
  const own = useId();
  const content = props.id ?? own;
  const classNames = dialogRecipe({
    classNames: { content: props.className },
    size: props.size,
  });

  return (
    <ArkDialog.Root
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
        onOpenChange(details.open);
      }}
      open={props.open}
      role={props.role ?? "dialog"}
      unmountOnExit
    >
      <Portal>
        <ArkDialog.Backdrop className={classNames.backdrop} />
        <DialogWindow
          app={dataAttributesOf(props)}
          classNames={classNames}
          closeLabel={props.closeLabel}
          description={props.description}
          title={props.title}
          windowRef={props.ref}
        >
          {props.children}
        </DialogWindow>
      </Portal>
    </ArkDialog.Root>
  );
}

export { Dialog };
export type { DialogProps };
