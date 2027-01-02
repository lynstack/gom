"use client";

import type { ReactElement, ReactNode, Ref, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";

import type { DataAttributes } from "./data-attributes.ts";
import { TooltipWords } from "./tooltip-words.tsx";

/**
 * A side of a control: above it, under it, or beside it, where `start`
 * and `end` are the sides that a line of text starts and ends at.
 */
type Side = "bottom" | "end" | "start" | "top";

/** A side of a control as the screen has it, which Ark UI places a box by. */
type Placement = "bottom" | "left" | "right" | "top";

/** What a TooltipBox takes: the control, the words, and what a control whose name the words are says of them. */
interface TooltipBoxProps {
  /** The words in the box. */
  readonly content: ReactNode;
  /** The one control the box points at, which takes the focus. */
  readonly children: Readonly<ReactElement>;
  /**
   * The `id` that the control has already, when something else that
   * floats, such as a menu, has made it its own button: the box is then
   * placed by this `id`. Left out for any other control, which is found
   * without one.
   */
  readonly trigger?: string | undefined;
  /**
   * The words are the control's name, which a screen reader has read
   * already: the box is hidden from it.
   */
  readonly named?: boolean | undefined;
  /** The side of the control that the box stands on. `top` when left out. */
  readonly side?: Side | undefined;
  /** The box, while it shows. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
  /** The `id` of the box. Ark UI's own when left out. */
  readonly id?: string | undefined;
  /**
   * Whether the box never shows, for a control that says its name itself
   * for now. The control is the same element either way, so it keeps the
   * focus when that changes.
   */
  readonly disabled?: boolean | undefined;
  /**
   * Shows the box whatever the pointer and the keyboard do, for words
   * that answer a press. Left out, the box shows while the pointer rests
   * on the control or the keyboard has moved to it.
   */
  readonly open?: true | undefined;
  /** What the app writes on the box for its own use. */
  readonly data?: DataAttributes | undefined;
}

/** How long the pointer rests on the control before the box shows, in ms. */
const RESTS = 400;

/** How long the box stays after the pointer has left the control and the box, in ms. */
const STAYS = 150;

/**
 * Where the box stands: 10 px from its control, which is this gap and
 * half of the arrow; on the other side where its own has no room; and
 * 8 px at least from the edge of the screen, with the arrow 6 px at
 * least from a corner of the box.
 */
const PLACE = { arrowPadding: 6, gutter: 6, overflowPadding: 8 } as const;

/**
 * Whether the text runs from right to left at `control`: in what holds
 * it, since Ark UI writes a `dir` of its own on the control itself.
 */
function isRtl(control: Element | null): boolean {
  const holder = control?.parentElement ?? undefined;
  return holder !== undefined && getComputedStyle(holder).direction === "rtl";
}

/** The side of the screen that `side` of a control is, where the text runs as `rtl` says. */
function placementOf(side: Side, rtl: boolean): Placement {
  if (side === "top" || side === "bottom") {
    return side;
  }
  return (side === "start") === rtl ? "right" : "left";
}

/**
 * Where a box on `side` goes when that side has no room: the other side,
 * which is all a box above or under its control needs. A box beside its
 * control may have room on neither side, as beside a control as wide as
 * the screen: it then goes above, or under.
 */
function fallbacksOf(placement: Placement): true | Placement[] {
  if (placement === "top" || placement === "bottom") {
    return true;
  }
  return [placement === "left" ? "right" : "left", "top", "bottom"];
}

/**
 * Takes a press of Escape for a box that shows. Ark UI hides the box on
 * it, and what the box may float in, a dialog, a popover or a menu,
 * leaves an Escape that was taken alone, as it leaves one that the app
 * took in `onEscapeKeyDown`: so Escape hides the box, and not what holds
 * its control.
 */
function takeEscape(event: KeyboardEvent): void {
  if (event.key === "Escape" && !event.isComposing) {
    event.preventDefault();
  }
}

/**
 * Takes each press of Escape for a box that shows, until what this
 * returns is called. The window hears a key before the document, where a
 * dialog hears it.
 */
function takeEachEscape(): () => void {
  // A listener of its own for each box: two show at once while the
  // pointer moves from one control to the next, and a browser keeps one
  // listener for one function.
  const listener = { handleEvent: takeEscape };
  globalThis.addEventListener("keydown", listener, true);
  return (): void => {
    globalThis.removeEventListener("keydown", listener, true);
  };
}

/** What a box on a side of its control is placed by, which is read from the control. */
interface Placed {
  /** The control, for Ark UI's part to hold. */
  readonly control: RefObject<HTMLButtonElement | null>;
  /** What Ark UI calls when the box shows or hides. */
  readonly handleOpenChange: (details: { readonly open: boolean }) => void;
  /** Whether the text runs from right to left at the control. */
  readonly rtl: boolean;
  /** Whether the box shows. */
  readonly shows: boolean;
}

/**
 * What a box on `side` of its control is placed by. Ark UI takes the
 * side when the box shows, before anything read then could be drawn: so
 * the way of the text is read when the control is drawn and each time
 * the box shows or hides, for the next time, and only for the sides that
 * depend on it.
 */
function usePlaced(side: Side): Placed {
  const control = useRef<HTMLButtonElement>(null);
  const [shows, setShows] = useState(false);
  const [rtl, setRtl] = useState(false);
  const byText = side === "start" || side === "end";

  useEffect(() => {
    setRtl(byText && isRtl(control.current));
  }, [byText]);

  function handleOpenChange(details: { readonly open: boolean }): void {
    setShows(details.open);
    setRtl(byText && isRtl(control.current));
  }

  return { control, handleOpenChange, rtl, shows };
}

/**
 * A box of words with an arrow, shown beside a control while the pointer
 * rests on it or the keyboard has moved to it: what a Tooltip and an
 * IconButton share. It stays while the pointer is on the box, and Escape
 * hides it. A scroll does not: the keyboard's focus scrolls the page
 * itself to bring a control into sight, and the box follows its control.
 * The box is in the page only while it shows.
 */
function TooltipBox(props: TooltipBoxProps): ReactNode {
  const placed = usePlaced(props.side ?? "top");
  const placement = placementOf(props.side ?? "top", placed.rtl);
  useEffect(
    () => (placed.shows ? takeEachEscape() : undefined),
    [placed.shows],
  );

  return (
    <ArkTooltip.Root
      closeDelay={STAYS}
      closeOnScroll={false}
      disabled={props.disabled}
      ids={{ content: props.id, trigger: props.trigger }}
      interactive
      lazyMount
      onOpenChange={placed.handleOpenChange}
      open={props.open}
      openDelay={RESTS}
      positioning={{ ...PLACE, flip: fallbacksOf(placement), placement }}
      unmountOnExit
    >
      <ArkTooltip.Trigger asChild ref={placed.control}>
        {props.children}
      </ArkTooltip.Trigger>
      <TooltipWords
        content={props.content}
        data={props.data}
        named={props.named}
        ref={props.ref}
      />
    </ArkTooltip.Root>
  );
}

export { TooltipBox };
