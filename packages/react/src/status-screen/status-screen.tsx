"use client";

import type { ReactElement, ReactNode, Ref, RefObject } from "react";
import { useEffect, useRef } from "react";
import type { StatusScreenVariant } from "@lynstack/gom-core/status-screen";
import { statusScreenRecipe } from "@lynstack/gom-core/status-screen";
import { takeLostFocus } from "@lynstack/gom-core/focus";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useTakenOver } from "#src/shared/taken-over.ts";

/** The props of a StatusScreen: its icon, its text, its actions, and the content your app preserved for the user. */
interface StatusScreenProps extends DataAttributes {
  /**
   * Your own icon, 24 px, rendered in the circle. It is hidden from
   * screen readers: the title says what happened.
   */
  readonly icon: Readonly<ReactElement>;
  /**
   * What happened, in a few words: the heading of the page, an `<h1>`.
   * It receives focus when the screen appears after the page has loaded
   * and nothing in the page has focus.
   */
  readonly title: ReactNode;
  /**
   * What the user needs to know and what to do next: a sentence or two.
   * When it is omitted, or a value React renders nothing for, such as
   * `false` or `""`, the screen has no description.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The meaning of the screen, shown by the color of the circle:
   * `neutral` for a plain fact, `primary` for something the user must
   * do, `destructive` for a failure.
   *
   * @default "neutral"
   */
  readonly variant?: StatusScreenVariant | undefined;
  /**
   * What the user can do next: your own `Button`s, links styled as
   * buttons, or a form. Put the primary action first. When it is
   * omitted, or a value React renders nothing for, the screen has no
   * actions.
   */
  readonly actions?: ReactNode | undefined;
  /**
   * Content your app preserved for the user, such as the text they had
   * typed, rendered below the actions at the full width of the screen.
   * When it is omitted, or a value React renders nothing for, nothing is
   * rendered below the actions.
   */
  readonly children?: ReactNode | undefined;
  /** Classes for layout only: a position in a grid. */
  readonly className?: string | undefined;
  /** The `id` of the screen's root element, a `<div>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /**
   * A ref to the screen's root element, a `<div>`, to measure it or to
   * find it. You do not need it to manage focus: the screen moves focus
   * to its title itself.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Gives the title the focus when the screen appears after the page has
 * loaded and nothing in the page has it: the button a person pressed
 * has left with what the screen took the place of. A screen that the
 * server drew is read where it stands, as the page is.
 *
 * @returns The ref of the title.
 */
function useLostFocus(): RefObject<HTMLHeadingElement | null> {
  const title = useRef<HTMLHeadingElement>(null);
  const takenOver = useTakenOver();
  const appeared = useRef(false);

  // Once, when it appears: React draws what it takes over a second time.
  useEffect(() => {
    if (!appeared.current && !takenOver && title.current !== null) {
      takeLostFocus(title.current);
    }
    appeared.current = true;
  }, [takenOver]);

  return title;
}

/**
 * A full-page state that replaces the content of a page: not found,
 * gone, locked, failed. It is a block for the page's `<main>`, and its
 * title is the page's heading. When it appears after the page has loaded
 * and the element that had focus is gone, its title receives focus, so
 * that keyboard and screen reader users continue from there. An element
 * that still has focus keeps it.
 */
function StatusScreen(props: StatusScreenProps): ReactNode {
  const { actions, children, description } = props;
  const classNames = statusScreenRecipe({
    classNames: { root: props.className },
    variant: props.variant,
  });
  const title = useLostFocus();

  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={props.ref}
    >
      <span
        aria-hidden="true"
        className={classNames.indicator}
        data-part="indicator"
      >
        {props.icon}
      </span>
      <h1
        className={classNames.title}
        data-part="title"
        ref={title}
        tabIndex={-1}
      >
        {props.title}
      </h1>
      {Boolean(description) && (
        <p className={classNames.description} data-part="description">
          {description}
        </p>
      )}
      {Boolean(actions) && (
        <div className={classNames.action} data-part="action">
          {actions}
        </div>
      )}
      {Boolean(children) && (
        <div className={classNames.body} data-part="body">
          {children}
        </div>
      )}
    </div>
  );
}

export { StatusScreen };
export type { StatusScreenProps };
