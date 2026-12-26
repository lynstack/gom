import type { ReactNode, Ref } from "react";
import type { SkeletonShape, SkeletonSize } from "@lynstack/gom-core/skeleton";
import { skeletonRecipe } from "@lynstack/gom-core/skeleton";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** Every prop of a Skeleton, without the rule that ties `size` to `shape`. */
interface SkeletonBaseProps extends DataAttributes {
  /**
   * What it is a placeholder for: `line` for a line of text, as tall as
   * the line height of the surrounding text; `box` for a control, an
   * image or a block; `pill` for a badge, a chip or anything round.
   *
   * @default "line"
   */
  readonly shape?: SkeletonShape | undefined;
  /**
   * For a box or a pill, the size of the control it is a placeholder
   * for: a minimum height of 32, 40 or 48 px, at least 44 px on touch
   * screens (`pointer: coarse`), with that control's corner radius. With
   * `none`, `className` sets the height. A line takes no size.
   *
   * @default "none"
   */
  readonly size?: SkeletonSize | undefined;
  /**
   * Its width, and the height of a box or a pill with no `size`:
   * `w-2/3`, `h-40`, `size-10`. A line with no width fills its
   * container. Also a margin, or a position in a row or a grid.
   */
  readonly className?: string | undefined;
  /** The `id` of the `<span>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<span>`, to measure it or to find it. */
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}

/**
 * The rule that ties `size` to `shape`: a line has the height of its
 * text, and only a box or a pill takes the size of a control.
 */
type SkeletonSizeProps =
  | {
      readonly shape?: "line" | undefined;
      readonly size?: "none" | undefined;
    }
  | {
      readonly shape: Exclude<SkeletonShape, "line">;
      readonly size?: SkeletonSize | undefined;
    };

/**
 * The props of a Skeleton: its shape, the size of the control it is a
 * placeholder for, and your classes for its width. A control size is
 * valid on a box or a pill only, so a component that wraps a Skeleton
 * takes these props and spreads them whole.
 */
type SkeletonProps = SkeletonBaseProps & SkeletonSizeProps;

/** The classes of the skeleton that `props` draws: a line takes no size. */
function classesOf(props: SkeletonProps): string {
  const { className } = props;
  return props.shape === undefined || props.shape === "line"
    ? skeletonRecipe({ className, shape: props.shape })
    : skeletonRecipe({ className, shape: props.shape, size: props.size });
}

/**
 * A placeholder for content that is loading, with the size of that
 * content, so that nothing shifts when it arrives. It is hidden from
 * screen readers: say what is loading in text, inside the region that is
 * loading, and mark that region `aria-busy="true"`. It does not pulse
 * with reduced motion.
 */
function Skeleton(props: SkeletonProps): ReactNode {
  return (
    <span
      {...dataAttributesOf(props)}
      aria-hidden="true"
      className={classesOf(props)}
      id={props.id}
      ref={props.ref}
    />
  );
}

export { Skeleton };
export type { SkeletonBaseProps, SkeletonProps, SkeletonSizeProps };
export { skeletonRecipe } from "@lynstack/gom-core/skeleton";
export type { SkeletonShape, SkeletonSize } from "@lynstack/gom-core/skeleton";
