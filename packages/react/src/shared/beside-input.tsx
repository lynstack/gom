import { prefixId, suffixId } from "./field-ids.ts";
import type { ReactNode } from "react";

/** What may stand in the box of a field, beside its input. */
interface Beside {
  readonly actions?: ReactNode;
  readonly icon?: ReactNode;
  readonly prefix?: string | undefined;
  readonly suffix?: string | undefined;
}

/** The classes of the box and of what stands in it, as the recipe of a field gives them. */
type BesideClasses = Readonly<
  Record<"actions" | "control" | "icon" | "prefix" | "suffix", string>
>;

/** What a BesideInput takes: the input, and what stands beside it. */
interface BesideInputProps {
  readonly beside: Beside;
  readonly classNames: BesideClasses;
  /** The id of the input, which those of the prefix and of the suffix are made from. */
  readonly id: string;
  /** The input, which wears `id`. */
  readonly children: ReactNode;
}

/** A text that ends in a mark, such as `https://` or `@`: what is typed after it goes on from it. */
const ENDS_IN_A_MARK = /\p{P}$/u;

/** What is read of a press on the box. */
interface Press {
  readonly button: number;
  readonly currentTarget: Pick<Element, "querySelector">;
  readonly preventDefault: () => void;
  readonly target: unknown;
}

/**
 * Gives the input the focus for a press on the box itself, or on what is
 * only read in it, which lets a press through to the box. The browser
 * would take the focus from the input for it.
 */
function focusInput(event: Press): void {
  if (event.button === 0 && event.target === event.currentTarget) {
    event.preventDefault();
    event.currentTarget.querySelector("input")?.focus();
  }
}

/** The ids of the prefix and of the suffix of the input `id`, which describe it. Nothing when it has neither. */
function affixIds(id: string, beside: Beside): string | undefined {
  const { prefix = "", suffix = "" } = beside;
  const ids = [
    prefix === "" ? "" : prefixId(id),
    suffix === "" ? "" : suffixId(id),
  ].filter((one: string) => one !== "");
  return ids.length === 0 ? undefined : ids.join(" ");
}

/** What stands before the input: the icon, then the prefix. */
function beforeOf(props: BesideInputProps): ReactNode {
  const { beside, classNames, id } = props;
  const { icon, prefix = "" } = beside;
  return (
    <>
      {Boolean(icon) && (
        <span aria-hidden className={classNames.icon} data-part="icon">
          {icon}
        </span>
      )}
      {prefix !== "" && (
        <span
          className={classNames.prefix}
          data-joined={ENDS_IN_A_MARK.test(prefix) ? "" : undefined}
          data-part="prefix"
          id={prefixId(id)}
        >
          {prefix}
        </span>
      )}
    </>
  );
}

/**
 * The box of a field that holds its input between an icon and a prefix,
 * before it, and a suffix and buttons, after it: a TextField and a
 * NumberField today. A press on any of them but a button gives the input
 * the focus.
 */
function BesideInput(props: BesideInputProps): ReactNode {
  const { beside, children, classNames, id } = props;
  const { actions, suffix = "" } = beside;
  return (
    <div
      className={classNames.control}
      data-part="control"
      onMouseDown={focusInput}
      role="presentation"
    >
      {beforeOf(props)}
      {children}
      {suffix !== "" && (
        <span
          className={classNames.suffix}
          data-part="suffix"
          id={suffixId(id)}
        >
          {suffix}
        </span>
      )}
      {Boolean(actions) && (
        <div className={classNames.actions} data-part="actions">
          {actions}
        </div>
      )}
    </div>
  );
}

export { BesideInput, affixIds };
export type { Beside };
