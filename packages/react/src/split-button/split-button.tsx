"use client";

import type { MouseEvent, ReactElement, ReactNode, Ref } from "react";
import type {
  SplitButtonSize,
  SplitButtonVariant,
} from "@lynstack/gom-core/split-button";
import { splitButtonRecipe } from "@lynstack/gom-core/split-button";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { MoreButton } from "./more-button.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { ignorePress } from "#src/shared/ignore-press.ts";

/** The props of a SplitButton: its main action, and what its second button opens. */
interface SplitButtonProps extends DataAttributes {
  /** The label of the main action. It may include an icon before the text. */
  readonly children: ReactNode;
  /** Called with the click event when the user clicks the main action. Not called while `busy` or `disabled`. */
  readonly onClick?:
    ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  /**
   * The accessible name of the second button, which is also the text of
   * its tooltip. It says what the button opens: "More ways to share",
   * not "More". It names the menu too.
   */
  readonly moreLabel: string;
  /**
   * Returns the `Menu` or the `Popover` that the second button opens.
   * Pass the button it receives as its `trigger`, and `align="end"`, so
   * that it lines up with the end of the split button.
   */
  readonly more: (trigger: Readonly<ReactElement>) => ReactNode;
  /**
   * What the main action is for.
   *
   * @default "secondary"
   */
  readonly variant?: SplitButtonVariant | undefined;
  /**
   * The minimum height: 32, 36 or 40 px.
   *
   * @default "md"
   */
  readonly size?: SplitButtonSize | undefined;
  /**
   * The loading state of the main action: it ignores clicks, submits
   * nothing and is exposed as `aria-disabled`, and keeps focus. The
   * second button still opens.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, on both buttons, for actions that
   * are not available yet. For an action in progress, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /**
   * The native button type of the main action. Only `"submit"` submits a
   * form.
   *
   * @default "button"
   */
  readonly type?: "button" | "submit" | undefined;
  /** Classes for layout only, on the root: margin, width, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the main action's button. */
  readonly id?: string | undefined;
  /** A ref to the main action's button. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/**
 * Two buttons that read as one: the main action, and beside it a button
 * with an arrow that opens the other ways to do the same, in a Menu or a
 * Popover. Each is a Tab stop of its own.
 */
function SplitButton(props: SplitButtonProps): ReactNode {
  const { busy = false, disabled, moreLabel, type = "button" } = props;
  const classNames = splitButtonRecipe({
    classNames: { root: props.className },
    size: props.size,
    variant: props.variant,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
    >
      <button
        aria-disabled={busy ? true : undefined}
        className={classNames.actionTrigger}
        data-part="action-trigger"
        disabled={disabled}
        id={props.id}
        onClick={busy ? ignorePress : props.onClick}
        ref={props.ref}
        type={type}
      >
        {props.children}
      </button>
      {props.more(
        <MoreButton
          classNames={classNames}
          disabled={disabled}
          label={moreLabel}
        />,
      )}
    </div>
  );
}

export { SplitButton };
export type { SplitButtonProps };
