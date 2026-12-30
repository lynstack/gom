"use client";

import type { PopoverPadding, PopoverSize } from "@lynstack/gom-core/popover";
import type { ReactElement, ReactNode, Ref } from "react";
import { useId, useState } from "react";
import { Popover as ArkPopover } from "@ark-ui/react/popover";
import { popoverRecipe } from "@lynstack/gom-core/popover";

import { focusAfter, useNestedTab } from "./nested.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PopoverBox } from "./popover-box.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useTriggerTaken } from "#src/shared/trigger-taken.ts";

/**
 * Every prop of a Popover, with its doc. `PopoverProps` is this type
 * with the rule of `PopoverOpenProps`.
 */
interface PopoverBaseProps extends DataAttributes {
  /**
   * The button that opens the popover: a `Button`, or an `IconButton`
   * for a button that shows only an icon. The popover sets
   * `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls` on it.
   * Do not give it an `id`: the popover sets its own. Pass one element,
   * or a component that spreads the props it receives on its button: the
   * popover warns in development when it cannot find its trigger.
   */
  readonly trigger: Readonly<ReactElement>;
  /**
   * The title of the popover, rendered at its top as an `<h2>`. It is
   * the popover's accessible name. When omitted, the accessible name is
   * `label`.
   */
  readonly title?: ReactNode | undefined;
  /**
   * The accessible name of a popover with no `title`: what the popover is
   * for. It is not shown, and a `title` takes its place. When both are
   * omitted, the accessible name is the text of the trigger, or the
   * `label` of an icon button: pass one when that text changes or does
   * not say what the popover holds.
   */
  readonly label?: string | undefined;
  /**
   * What the user must know before they act, rendered under the title.
   * It is the popover's accessible description.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The edge of the trigger that the popover aligns with. In
   * left-to-right text, `start` is the left edge and `end` the right
   * edge.
   *
   * @default "start"
   */
  readonly align?: "end" | "start" | undefined;
  /**
   * The side of the trigger that the popover opens on. Use `top` for a
   * trigger in a bar at the bottom of the viewport. When that side has
   * no room, the popover opens on the other side.
   *
   * @default "bottom"
   */
  readonly side?: "bottom" | "top" | undefined;
  /**
   * The width of the popover: 224 px for `sm`, 288 px for `md`, 384 px
   * for `lg`. `fit` is as wide as your content, 384 px at most: a width
   * on your content decides, or else its longest line. The popover is
   * never wider than the viewport less 8 px at each side.
   *
   * @default "md"
   */
  readonly size?: PopoverSize | undefined;
  /**
   * The padding around your content. Use `none` for content that brings
   * its own, such as rows that go from edge to edge. The popover clips
   * what passes its border, so leave a focus ring its room.
   *
   * @default "md"
   */
  readonly padding?: PopoverPadding | undefined;
  /**
   * Whether the popover has an arrow that points at its trigger. Without
   * one it is 6 px from the trigger, not 10 px.
   *
   * @default true
   */
  readonly arrow?: boolean | undefined;
  /**
   * Whether the popover is open, for a controlled popover that your app
   * closes itself. Pass it together with `onOpenChange`, never alone.
   * When omitted, the popover is uncontrolled: it opens from its trigger
   * and closes itself.
   */
  readonly open?: boolean | undefined;
  /**
   * Called with `true` when the user opens the popover from its trigger,
   * and with `false` when they close it, with the trigger, with Escape,
   * with a click outside it, or by moving focus out of it. When the
   * popover is controlled, set `open` from it.
   */
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /**
   * Called with the `keydown` event of Escape before the popover closes
   * on it, for a control inside that Escape cancels. Call its
   * `preventDefault()` to keep the popover open.
   */
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  /**
   * Returns the element that receives focus when the popover opens. When
   * it is omitted or returns `null`, the first focusable element in the
   * popover receives focus, or the popover itself when it contains none.
   */
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  /** The content of the popover: your own. */
  readonly children: ReactNode;
  /**
   * Classes for layout only, on the popover's box, such as a minimum
   * height. The width is set by `size`.
   */
  readonly className?: string | undefined;
  /**
   * The `id` of the popover's box. When omitted, the popover generates
   * one. The trigger's `aria-controls` points at the box either way.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the popover's box, a `<div>`. It is `null` while the
   * popover is closed.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The rule of `open`: a controlled popover must be told when to change,
 * so `open` is passed together with `onOpenChange`, or not at all.
 */
type PopoverOpenProps =
  | {
      readonly open: boolean;
      readonly onOpenChange: (open: boolean) => void;
    }
  | {
      readonly open?: undefined;
      readonly onOpenChange?: ((open: boolean) => void) | undefined;
    };

/**
 * The props of a Popover: its trigger, its text, its placement, and your
 * content. `open` is passed together with `onOpenChange` or not at all,
 * so a component that takes these props passes them on whole.
 */
type PopoverProps = PopoverBaseProps & PopoverOpenProps;

/**
 * The distance of the box from its trigger: 10 px, which is this gap
 * and half of the arrow, or the gap alone with no arrow. The box stays
 * at least 8 px from the edge of the viewport, and its arrow at least
 * 12 px from a corner of the box, past the corner's radius.
 */
const PLACE = { arrowPadding: 12, gutter: 6, overflowPadding: 8 } as const;

/**
 * A non-modal overlay anchored to the button that opened it, for your
 * own content: a note with a link, a field, a few controls. Focus moves
 * into it, and the page behind stays usable. It closes with its trigger,
 * with Escape, with a click outside it and when focus leaves it, and
 * focus then returns to the trigger unless the user moved it elsewhere.
 * It opens on a click only, which a trigger that is `disabled` or in the
 * loading state (`busy`) ignores, so such a trigger opens nothing. The
 * box is in the DOM only while the popover is open.
 */
function Popover(props: PopoverProps): ReactNode {
  const { align = "start", onOpenChange, side = "bottom" } = props;
  const button = useId();
  const [own, setOwn] = useState(false);
  const classNames = popoverRecipe({
    classNames: { content: props.className },
    padding: props.padding,
    size: props.size,
  });
  useTriggerTaken(button, "Popover");
  useNestedTab(button);

  return (
    <ArkPopover.Root
      finalFocusEl={() => focusAfter(button)}
      ids={{ content: props.id, trigger: button }}
      initialFocusEl={props.initialFocus}
      lazyMount
      onEscapeKeyDown={props.onEscapeKeyDown}
      onOpenChange={(details: { readonly open: boolean }) => {
        setOwn(details.open);
        onOpenChange?.(details.open);
      }}
      open={props.open ?? own}
      positioning={{ ...PLACE, placement: `${side}-${align}` }}
      unmountOnExit
    >
      <ArkPopover.Trigger asChild>{props.trigger}</ArkPopover.Trigger>
      <PopoverBox
        app={dataAttributesOf(props)}
        arrow={props.arrow ?? true}
        boxRef={props.ref}
        button={button}
        classNames={classNames}
        description={props.description}
        label={props.label}
        title={props.title}
      >
        {props.children}
      </PopoverBox>
    </ArkPopover.Root>
  );
}

export { Popover };
export type { PopoverBaseProps, PopoverOpenProps, PopoverProps };
