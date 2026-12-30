"use client";

import type {
  ComponentProps,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import type { ToggleButtonSize } from "@lynstack/gom-core/toggle-button";
import { toggleButtonRecipe } from "@lynstack/gom-core/toggle-button";

import { TooltipBox } from "#src/shared/tooltip-box.tsx";
import { ignorePress } from "#src/shared/ignore-press.ts";
import { namedKeys } from "#src/shared/named-keys.tsx";

/**
 * Every native `<button>` attribute, plus the accessible name and the
 * pressed state of a ToggleButton: every prop of a ToggleButton, without
 * the rule that `labelHidden` requires an `icon` and `shortcut`
 * requires `labelHidden` (`ToggleButtonLabelProps`). A component that wraps a ToggleButton
 * builds its props from the two types, because `Omit` and `Pick` of
 * `ToggleButtonProps` lose those rules.
 */
interface ToggleButtonBaseProps extends Omit<
  ComponentProps<"button">,
  | "aria-label"
  | "aria-labelledby"
  | "aria-pressed"
  | "children"
  | "onClick"
  | "title"
  | "type"
> {
  /**
   * The accessible name. It says what the button turns on: "Bold", not
   * "Turn bold on". Keep it the same on and off: a screen reader
   * announces the pressed state.
   */
  readonly label: string;
  /**
   * The icon before the label, which your app supplies and sizes: 14 px
   * in `xs`, 16 px in the other sizes. With `labelHidden`, it is all the
   * button shows: 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in
   * `md`.
   */
  readonly icon?: ReactNode | undefined;
  /**
   * Hides the label visually: the button shows only its icon, in a
   * square. The label stays the accessible name, and shows in a tooltip
   * on hover and on keyboard focus. Requires `icon`.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * The keys that do the same when pressed together, each as it is
   * printed on the keyboard: `["Ctrl", "B"]`, or `["⌘", "B"]` on a Mac.
   * The tooltip shows them after the label, each as a Kbd. Your app
   * listens for the keys. A screen reader does not read the tooltip:
   * expose the same keys with `aria-keyshortcuts`. Only with
   * `labelHidden`: a button with a visible label has no tooltip.
   */
  readonly shortcut?: readonly string[] | undefined;
  /** Whether the button is on. It is controlled: the button renders what this prop says. */
  readonly pressed: boolean;
  /**
   * Called with the new state when the user clicks the button, `true`
   * for on. Set `pressed` from it. Not called while `busy` or
   * `disabled`.
   */
  readonly onPressedChange: (pressed: boolean) => void;
  /**
   * The minimum height: 28, 32, 36 or 40 px.
   *
   * @default "md"
   */
  readonly size?: ToggleButtonSize | undefined;
  /**
   * The loading state: an action is in progress. The button ignores
   * clicks and is exposed as `aria-disabled`. Unlike `disabled`, it
   * keeps focus.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, for a tool that is not available
   * yet. The button cannot be clicked or focused, and shows no tooltip.
   * For an action in progress, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only: margin, grid placement. */
  readonly className?: string | undefined;
}

/**
 * The two ways a ToggleButton shows its label: visible, beside its icon,
 * or hidden. A button that hides its label shows only its icon, so
 * `icon` is required with `labelHidden`, and has a tooltip, which alone
 * shows a `shortcut`.
 */
type ToggleButtonLabelProps =
  | {
      readonly labelHidden?: false | undefined;
      readonly shortcut?: undefined;
    }
  | {
      readonly icon: ReactNode;
      readonly labelHidden: true;
      readonly shortcut?: readonly string[] | undefined;
    };

/**
 * The props of a ToggleButton: its accessible name, its pressed state,
 * and the callback for a click. With `labelHidden`, `icon` is required.
 */
type ToggleButtonProps = ToggleButtonBaseProps & ToggleButtonLabelProps;

/**
 * The press that a part of Ark UI writes on the button it is given: the
 * one that opens a popover or a menu, or hides a tooltip. An app writes
 * none: it is told by `onPressedChange`.
 */
interface Written {
  readonly onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
}

/**
 * A button that stays pressed: it turns one option on or off,
 * immediately, for what the user is working on, as bold does for the
 * selected text. It is a `<button>` with `aria-pressed`. With
 * `labelHidden` it shows only its icon, and its `label` in a tooltip on
 * hover and on keyboard focus. For a setting that persists, use a
 * Switch.
 */
function ToggleButton(props: ToggleButtonProps): ReactNode {
  const {
    "aria-describedby": describedBy,
    "aria-disabled": ariaDisabled,
    busy = false,
    className,
    icon,
    label,
    labelHidden = false,
    onClick,
    onPressedChange,
    pressed,
    shortcut,
    size,
    ...rest
  }: ToggleButtonProps & Written = props;

  function press(event: MouseEvent<HTMLButtonElement>): void {
    onClick?.(event);
    onPressedChange(!pressed);
  }

  const button = (
    // A tooltip makes its control say that the tooltip's words describe
    // it. Here the words are the button's name, which a screen reader
    // would then read twice: so a button that shows its icon alone says
    // what the app says describes it, or that nothing does.
    <button
      {...rest}
      aria-describedby={labelHidden ? (describedBy ?? "") : describedBy}
      aria-disabled={busy ? true : ariaDisabled}
      aria-label={labelHidden ? label : undefined}
      aria-pressed={pressed}
      className={toggleButtonRecipe({ className, labelHidden, size })}
      onClick={busy ? ignorePress : press}
      type="button"
    >
      {icon}
      {labelHidden ? undefined : label}
    </button>
  );

  return labelHidden ? (
    <TooltipBox content={namedKeys(label, shortcut)} named trigger={rest.id}>
      {button}
    </TooltipBox>
  ) : (
    button
  );
}

export { ToggleButton };
export type {
  ToggleButtonBaseProps,
  ToggleButtonLabelProps,
  ToggleButtonProps,
};
