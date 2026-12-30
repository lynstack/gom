import type { ReactNode, Ref } from "react";

import type { DataAttributes } from "./data-attributes.ts";
import { dataAttributesOf } from "./data-attributes.ts";

/** The props of every icon: only `className`, `id`, `ref` and `data-*`. */
interface IconProps extends DataAttributes {
  /**
   * Classes for its size and its place: `size-5` for 20 px, a margin.
   * When omitted, the icon is 16 px. It takes the color of the text
   * around it.
   */
  readonly className?: string | undefined;
  /** The `id` of the `<svg>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<svg>`. */
  readonly ref?: Ref<SVGSVGElement> | undefined;
}

/** The props of the frame of an icon. */
interface IconFrameProps {
  /** The shapes of the icon. */
  readonly children: ReactNode;
  /** What the app gave the icon. */
  readonly icon: IconProps;
}

/**
 * What every icon is drawn in: a grid of 24, a line of 2 with round ends,
 * in the color of the text around it. It is hidden from screen readers:
 * the text beside it, or the name of the control that holds it, says
 * what it means.
 */
function IconFrame(props: IconFrameProps): ReactNode {
  const { icon } = props;
  return (
    <svg
      {...dataAttributesOf(icon)}
      aria-hidden="true"
      className={icon.className}
      fill="none"
      height="16"
      id={icon.id}
      ref={icon.ref}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="16"
    >
      {props.children}
    </svg>
  );
}

export { IconFrame };
export type { IconProps };
