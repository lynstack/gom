"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import type { ButtonVariant } from "@lynstack/gom-core/button";
import type { CopyButtonSize } from "@lynstack/gom-core/copy-button";
import { CopyInside } from "./copy-inside.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { IconButtonVariant } from "@lynstack/gom-core/icon-button";
import { TooltipBox } from "#src/shared/tooltip-box.tsx";
import { classesOf } from "./copy-classes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useCopied } from "./use-copied.ts";

/** Every prop of a CopyButton, before the rule that ties `variant` to `labelHidden`. */
interface CopyButtonBaseProps extends DataAttributes {
  /**
   * The text to copy, or a function that gives it when the button is
   * pressed. For text that has to be loaded first, return its promise:
   * the button hands it to the browser within the press, which Safari
   * asks for.
   */
  readonly value: string | (() => Promise<string> | string);
  /**
   * The accessible name, and the visible text unless `labelHidden`: what
   * is copied, "Copy link". After a press the name still starts with it.
   */
  readonly label: string;
  /**
   * What the button shows for 2 seconds once the text is copied, and
   * says to a screen reader: "Copied".
   */
  readonly copiedLabel: string;
  /**
   * What the button shows for 4 seconds when the text could not be
   * copied, and says to a screen reader: "Could not copy". A browser
   * refuses to copy on a page that is not served over HTTPS, for one.
   */
  readonly failedLabel: string;
  /**
   * Hides the label visually: the button shows its icon alone, and its
   * label in a tooltip on hover and on keyboard focus. What came of a
   * press then shows in that tooltip, also after a touch.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * The icon of the button while it waits for a press, sized by the
   * button. A CopyIcon when left out.
   */
  readonly icon?: Readonly<ReactElement> | undefined;
  /**
   * The look: that of a Button, `secondary` when left out, or with
   * `labelHidden` that of an IconButton, which has no `link` and no
   * `destructive-ghost` or `destructive-outline`, and is `ghost` when
   * left out.
   */
  readonly variant?: ButtonVariant | undefined;
  /**
   * The size: that of a Button, or of an IconButton with `labelHidden`.
   *
   * @default "md"
   */
  readonly size?: CopyButtonSize | undefined;
  /**
   * The native `disabled` attribute, for when there is nothing to copy
   * yet. The button cannot be clicked or focused.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the `<button>`: margin, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the `<button>`. */
  readonly id?: string | undefined;
  /** A ref to the `<button>`. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** The two ways a CopyButton shows its label, each with the variants of the button it then is. */
type CopyButtonLabelProps =
  | { readonly labelHidden?: false | undefined }
  | {
      readonly labelHidden: true;
      readonly variant?: IconButtonVariant | undefined;
    };

/** The props of a CopyButton: what it copies, and its words before and after. */
type CopyButtonProps = CopyButtonBaseProps & CopyButtonLabelProps;

/**
 * A button that copies a text to the clipboard, and says on itself
 * whether it did: a check and `copiedLabel`, or a warning and
 * `failedLabel`. It keeps its width when it says that it copied. For
 * another control that copies, such as an item of a menu, call `copyText`
 * of `@lynstack/gom-react/clipboard`.
 */
function CopyButton(props: CopyButtonProps): ReactNode {
  const { id, label, labelHidden = false } = props;
  const said = { copied: props.copiedLabel, failed: props.failedLabel };
  const { press, result, told } = useCopied(props.value, said);
  const words = { ...said, idle: label };
  const classNames = classesOf(props);
  // The name holds the words that are seen, for a user who says them to
  // press the button: WCAG 2.5.3, Label in Name.
  const name =
    labelHidden || result === undefined ? label : `${label} ${words[result]}`;

  // A tooltip makes its control say that the tooltip's words describe it.
  // Here they are the button's name, or are announced: so a button that
  // shows its icon alone says that nothing describes it.
  const button = (
    <button
      {...dataAttributesOf(props)}
      aria-describedby={labelHidden ? "" : undefined}
      aria-label={name}
      className={classNames.button}
      disabled={props.disabled}
      id={id}
      onClick={press}
      ref={props.ref}
      type="button"
    >
      <CopyInside
        classNames={classNames}
        icon={props.icon}
        labelHidden={labelHidden}
        shown={result ?? "idle"}
        words={words}
      />
    </button>
  );

  return labelHidden ? (
    <TooltipBox
      content={words[told ?? "idle"]}
      named
      open={result === undefined ? undefined : true}
      trigger={id}
    >
      {button}
    </TooltipBox>
  ) : (
    button
  );
}

export { CopyButton };
export type { CopyButtonProps };
