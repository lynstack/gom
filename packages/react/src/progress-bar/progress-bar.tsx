import type { ReactNode, Ref } from "react";
import type { ProgressBarVariant } from "@lynstack/gom-core/progress-bar";
import { progressBarRecipe } from "@lynstack/gom-core/progress-bar";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The value of work that is done. */
const DONE = 100;

/** The props of a ProgressBar. */
interface ProgressBarProps extends DataAttributes {
  /**
   * The accessible name: what is in progress, "Uploading report.pdf". It
   * is not shown: write what a user sees beside the bar.
   */
  readonly label: string;
  /**
   * How much is done, in percent, 0 to 100. A value outside is taken to
   * the nearer end, and `NaN`, which 0 of 0 gives, to 0.
   */
  readonly value: number;
  /**
   * The color of what is done: `primary` while the work goes on,
   * `neutral` while it is held, such as a paused upload. The color alone
   * says nothing: say that it is held in the text beside the bar.
   *
   * @default "primary"
   */
  readonly variant?: ProgressBarVariant | undefined;
  /**
   * Classes for layout only: margin, width, grid placement. In a row,
   * give the bar its share: `flex-1`.
   */
  readonly className?: string | undefined;
  /** The `id` of the bar. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the bar, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** `value` from 0 to 100. `NaN` is above nothing, so it is 0. */
function percentOf(value: number): number {
  return value > 0 ? Math.min(value, DONE) : 0;
}

/**
 * A bar that fills as work is done, for work whose progress is known: an
 * upload, a download, an import. Write what is in progress, and how far
 * it is, beside it. A screen reader reads the bar when the user reaches
 * it, and is told of no change. For work of unknown duration, use a
 * Spinner.
 */
function ProgressBar(props: ProgressBarProps): ReactNode {
  const { className, id, label, ref, variant } = props;
  const percent = percentOf(props.value);
  const classNames = progressBarRecipe({
    classNames: { root: className },
    variant,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
      id={id}
      ref={ref}
    >
      <div
        className={classNames.range}
        data-part="range"
        style={{ translate: `${percent - DONE}%` }}
      />
      <progress
        aria-label={label}
        className={classNames.progress}
        data-part="progress"
        max={DONE}
        value={Math.round(percent)}
      />
    </div>
  );
}

export { ProgressBar };
export type { ProgressBarProps };
export { progressBarRecipe } from "@lynstack/gom-core/progress-bar";
export type { ProgressBarVariant } from "@lynstack/gom-core/progress-bar";
