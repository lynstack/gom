"use client";

import type { ComponentProps, ReactNode } from "react";
import type {
  IconButtonSize,
  IconButtonVariant,
} from "@lynstack/gom-core/icon-button";
import { iconButtonRecipe } from "@lynstack/gom-core/icon-button";

import { TooltipBox } from "#src/shared/tooltip-box.tsx";
import { ignorePress } from "#src/shared/ignore-press.ts";
import { namedKeys } from "#src/shared/named-keys.tsx";

/** Every native `<button>` attribute, plus the accessible name, the variant, the size and the loading state of an IconButton. */
interface IconButtonProps extends Omit<
  ComponentProps<"button">,
  "aria-label" | "aria-labelledby" | "children" | "title"
> {
  /**
   * The accessible name, which is also the text of the tooltip. It says
   * what the button does: "Delete the voice", not "Trash".
   */
  readonly label: string;
  /**
   * The keys that do the same when pressed together, each as it is
   * printed on the keyboard: `["Ctrl", "B"]`, or `["⌘", "B"]` on a Mac.
   * The tooltip shows them after the label, each as a Kbd. Your app
   * listens for the keys. A screen reader does not read the tooltip:
   * expose the same keys with `aria-keyshortcuts`.
   */
  readonly shortcut?: readonly string[] | undefined;
  /**
   * The icon, which your app supplies and sizes: 14 px in `xs`, 16 px in
   * `sm` and `compact`, 20 px in `md` and `lg`.
   */
  readonly children: ReactNode;
  /**
   * What the action is for.
   *
   * @default "ghost"
   */
  readonly variant?: IconButtonVariant | undefined;
  /**
   * The side of the square: 28, 32, 36, 40 or 48 px.
   *
   * @default "md"
   */
  readonly size?: IconButtonSize | undefined;
  /**
   * The loading state: an action is in progress. The button ignores
   * clicks, submits nothing and is exposed as `aria-disabled`. Unlike
   * `disabled`, it keeps focus.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, for an action that is not available
   * yet. The button cannot be clicked or focused, and shows no tooltip.
   * For an action in progress, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /**
   * The native button type. Only `"submit"` submits a form.
   *
   * @default "button"
   */
  readonly type?: "button" | "reset" | "submit" | undefined;
  /** Classes for layout only: margin, grid placement. */
  readonly className?: string | undefined;
}

/**
 * A button that shows only an icon. Its `label` is its accessible name,
 * and shows in a tooltip on hover and on keyboard focus. Where there is
 * room for text, use a Button.
 */
function IconButton(props: IconButtonProps): ReactNode {
  const {
    "aria-describedby": describedBy = "",
    "aria-disabled": ariaDisabled,
    busy = false,
    children,
    className,
    id,
    label,
    onClick,
    shortcut,
    size,
    type = "button",
    variant,
    ...rest
  } = props;
  return (
    <TooltipBox content={namedKeys(label, shortcut)} named trigger={id}>
      {/* A tooltip makes its control say that the tooltip's words describe
          it. Here the words are the button's name, which a screen reader
          would then read twice: so the button says what the app says
          describes it, or that nothing does. */}
      <button
        {...rest}
        aria-describedby={describedBy}
        aria-disabled={busy ? true : ariaDisabled}
        aria-label={label}
        className={iconButtonRecipe({ className, size, variant })}
        id={id}
        onClick={busy ? ignorePress : onClick}
        type={type}
      >
        {children}
      </button>
    </TooltipBox>
  );
}

export { IconButton };
export type { IconButtonProps };
