"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import { useId, useState } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PopoverAt } from "#src/popover/popover-at.tsx";
import type { PopoverOpenProps } from "#src/popover/popover-props.ts";
import type { PopoverSize } from "@lynstack/gom-core/popover";
import { SheetBody } from "#src/sheet/sheet-body.tsx";
import { SheetGiven } from "#src/sheet/sheet-given.tsx";
import { focusAfter } from "#src/popover/nested.ts";
import { useAsSheet } from "./as-sheet.ts";
import { useTakenOver } from "#src/shared/taken-over.ts";

/**
 * Every prop of a Panel, with its doc. `PanelProps` is this type with
 * the rule of `PopoverOpenProps`.
 */
interface PanelBaseProps extends DataAttributes {
  /**
   * The button that opens the panel: a `Button`, or an `IconButton` for a
   * button that shows only an icon. The panel sets
   * `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls` on it.
   * Do not give it an `id`: the panel sets its own. Pass one element, or a
   * component that spreads the props it receives on its button: the panel
   * warns in development when it cannot find its trigger.
   */
  readonly trigger: Readonly<ReactElement>;
  /** The title of the panel, rendered at its top as an `<h2>`. It is the panel's accessible name. */
  readonly title: ReactNode;
  /**
   * What the user must know before they act, rendered under the title. It
   * is the panel's accessible description.
   */
  readonly description?: ReactNode | undefined;
  /** The accessible name of the close button, which the sheet has and the popover has not. */
  readonly closeLabel: string;
  /**
   * The edge of the trigger that the popover aligns with. In
   * left-to-right text, `start` is the left edge and `end` the right
   * edge. It changes nothing in a sheet.
   *
   * @default "start"
   */
  readonly align?: "end" | "start" | undefined;
  /**
   * The side of the trigger that the popover opens on. When that side has
   * no room, the popover opens on the other side. It changes nothing in a
   * sheet.
   *
   * @default "bottom"
   */
  readonly side?: "bottom" | "top" | undefined;
  /**
   * The width of the popover: 224 px for `sm`, 288 px for `md`, 384 px for
   * `lg`, and as wide as your content, 384 px at most, for `fit`. It
   * changes nothing in a sheet, which is as wide as the viewport.
   *
   * @default "md"
   */
  readonly size?: PopoverSize | undefined;
  /**
   * Whether the panel is open, for a controlled panel that your app closes
   * itself. Pass it together with `onOpenChange`, never alone. When
   * omitted, the panel is uncontrolled: it opens from its trigger and
   * closes itself.
   */
  readonly open?: boolean | undefined;
  /**
   * Called with `true` when the user opens the panel from its trigger, and
   * with `false` when they close it, in any way that a popover or a sheet
   * is closed. When the panel is controlled, set `open` from it.
   */
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /**
   * Called with the `keydown` event of Escape before the panel closes on
   * it, for a control inside that Escape cancels. Call its
   * `preventDefault()` to keep the panel open.
   */
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  /**
   * Returns the element that receives focus when the panel opens. When it
   * is omitted or returns `null`, the first focusable element receives
   * focus in a popover, and the sheet itself in a sheet, so that no
   * keyboard covers it on a phone.
   */
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  /** The content of the panel: your own, each thing 12 px under the one before. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the box of the popover or on the sheet,
   * such as a minimum height.
   */
  readonly className?: string | undefined;
  /** The `id` of the box of the popover, or of the sheet. When omitted, the panel generates one. */
  readonly id?: string | undefined;
  /**
   * A ref to the box of the popover, or to the sheet, a `<div>`. It is
   * `null` while the panel is closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The props of a Panel: its trigger, its text, the placement of its
 * popover, and your content. `open` is passed together with
 * `onOpenChange` or not at all, so a component that takes these props
 * passes them on whole.
 */
type PanelProps = PanelBaseProps & PopoverOpenProps;

/**
 * Your own content behind a button, for every screen: a Popover next to
 * the button on a screen of 640 px or more, and a Sheet at the bottom of a
 * narrower one. Which of the two is chosen as it opens, and kept until it
 * closes, so that a phone that is turned loses nothing the user typed.
 * Focus returns to the button when it closes.
 */
function Panel(props: PanelProps): ReactNode {
  const button = useId();
  const [own, setOwn] = useState(false);
  // A server does not know how wide the screen is, so what is open from
  // the start appears once the page has taken over.
  const takenOver = useTakenOver();
  const open = (props.open ?? own) && !takenOver;
  const asSheet = useAsSheet(open);

  function change(next: boolean): void {
    setOwn(next);
    props.onOpenChange?.(next);
  }

  const body = (
    <SheetBody className="flex flex-col gap-3">{props.children}</SheetBody>
  );

  return (
    <>
      <PopoverAt
        button={button}
        given={{ ...props, onOpenChange: change, open: open && !asSheet }}
        name="Panel"
        openElsewhere={open && asSheet}
      />
      <SheetGiven
        given={{
          ...props,
          children: body,
          finalFocus: () => focusAfter(button),
          onOpenChange: change,
          open: open && asSheet,
        }}
      />
    </>
  );
}

export { Panel };
export type { PanelBaseProps, PanelProps };
