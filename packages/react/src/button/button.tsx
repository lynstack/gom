"use client";

import type { ButtonSize, ButtonVariant } from "@lynstack/gom-core/button";
import type { ComponentProps, ReactNode } from "react";
import { buttonRecipe } from "@lynstack/gom-core/button";

import { ignorePress } from "#src/shared/ignore-press.ts";

/** Every native `<button>` attribute, plus the variant, the size and the loading state of a Button. */
interface ButtonProps extends Omit<ComponentProps<"button">, "children"> {
  /** The label. It may include an icon before or after the text. */
  readonly children: ReactNode;
  /**
   * What the action is for.
   *
   * @default "secondary"
   */
  readonly variant?: ButtonVariant | undefined;
  /**
   * The minimum height: 28, 32, 36, 40 or 48 px. `compact`, 36 px, is
   * for a row of buttons in a page's header, beside fields and chips.
   *
   * @default "md"
   */
  readonly size?: ButtonSize | undefined;
  /**
   * The loading state: an action is in progress, the button's own or one
   * started beside it. The button ignores clicks, submits nothing and is
   * exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, for an action that is not available
   * yet. The button cannot be clicked or focused. For an action in
   * progress, use `busy`.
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
  /** Classes for layout only: margin, width, grid placement. */
  readonly className?: string | undefined;
}

/**
 * A button that triggers an action. Its children are its label. For a
 * link that must look like a button, put `buttonRecipe` on the `<a>`.
 */
function Button(props: ButtonProps): ReactNode {
  const {
    "aria-disabled": ariaDisabled,
    busy = false,
    children,
    className,
    onClick,
    size,
    type = "button",
    variant,
    ...rest
  } = props;
  return (
    <button
      {...rest}
      aria-disabled={busy ? true : ariaDisabled}
      className={buttonRecipe({ className, size, variant })}
      onClick={busy ? ignorePress : onClick}
      type={type}
    >
      {children}
    </button>
  );
}

export { Button };
export type { ButtonProps };
