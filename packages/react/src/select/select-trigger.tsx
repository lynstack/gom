"use client";

import type { MouseEvent, ReactNode, Ref } from "react";
import { Select as ArkSelect } from "@ark-ui/react/select";
import type { SelectOption } from "./select-option.ts";
import { Spinner } from "#src/spinner/spinner.tsx";

/** The classes of the trigger and of what it holds, as the select's recipe gives them. */
interface SelectTriggerClasses {
  readonly trigger: string;
  readonly valueText: string;
  readonly indicator: string;
}

/** What a SelectTrigger takes: the selected option, and what the select says of itself. */
interface SelectTriggerProps {
  readonly classNames: SelectTriggerClasses;
  /** The select is in the loading state: its trigger says that it is disabled, and keeps focus. */
  readonly busy: boolean;
  /** The ids of the description and of the error, which describe the trigger. */
  readonly describedBy: string | undefined;
  /** The selected option, or nothing while there is none. */
  readonly held: SelectOption | undefined;
  readonly placeholder: string | undefined;
  readonly triggerRef: Ref<HTMLButtonElement> | undefined;
}

/** The arrow at the end of the trigger, which says that a list opens: a shape, which the trigger's state names. */
function arrow(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

/**
 * The arrow at the end of the trigger, which gives way to a spinner in
 * the loading state. Ark UI draws its part as a `<div>`, which a button
 * cannot hold: here it is a `<span>`.
 */
function indicatorOf(className: string, busy: boolean): ReactNode {
  return (
    <ArkSelect.Indicator asChild className={className}>
      <span>{busy ? <Spinner /> : arrow()}</span>
    </ArkSelect.Indicator>
  );
}

/**
 * Gives the trigger the focus when it is pressed, as every browser does
 * but Safari, which gives a button that a pointer presses none: a press
 * that closes the list would leave the focus nowhere, since the list,
 * which had it, leaves the page.
 */
function takeFocus(event: MouseEvent<HTMLButtonElement>): void {
  event.currentTarget.focus({ preventScroll: true });
}

/**
 * The trigger of a Select: a button in the box of a text field, with the
 * icon and the label of the selected option, or the placeholder, and an
 * arrow at its end. In the loading state it says that it is disabled,
 * and keeps focus.
 */
function SelectTrigger(props: SelectTriggerProps): ReactNode {
  const { busy, classNames, held } = props;
  return (
    <ArkSelect.Trigger
      aria-describedby={props.describedBy}
      aria-disabled={busy ? true : undefined}
      className={classNames.trigger}
      onClick={takeFocus}
      ref={props.triggerRef}
    >
      {held?.icon}
      <ArkSelect.ValueText className={classNames.valueText}>
        {held?.label ?? props.placeholder}
      </ArkSelect.ValueText>
      {indicatorOf(classNames.indicator, busy)}
    </ArkSelect.Trigger>
  );
}

export { SelectTrigger };
