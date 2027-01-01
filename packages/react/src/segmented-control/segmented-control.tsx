"use client";

import type { ReactNode, Ref } from "react";
import type {
  SegmentedControlSize,
  SegmentedControlVariant,
} from "@lynstack/gom-core/segmented-control";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { GroupFieldset } from "#src/shared/group-fieldset.tsx";
import { NO_STOP } from "#src/shared/no-stop.ts";
import { SegmentItem } from "./segment-item.tsx";
import type { SegmentOption } from "./segment-option.ts";
import { choiceTeller } from "#src/shared/radio-value.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { radioReached } from "#src/shared/reached.ts";
import { segmentedControlRecipe } from "@lynstack/gom-core/segmented-control";
import { useControlId } from "#src/shared/field-ids.ts";

/** The props of a SegmentedControl: its label, its segments, and the selected value. */
interface SegmentedControlProps<
  Value extends string = string,
> extends DataAttributes {
  /** The label of the control, shown above it. It is the control's accessible name. */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It still names the control for screen
   * readers. Use it only where the labels of the segments, or visible
   * text beside the control, say what is being chosen.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * The `value` of the selected segment. The control is controlled: it
   * shows this value.
   */
  readonly value: Value;
  /**
   * Called with the `value` of the segment the user selects, by a click
   * or with the arrow keys, so that your app updates `value`.
   */
  readonly onValueChange: (value: Value) => void;
  /** The segments, in the order they are shown. */
  readonly options: readonly SegmentOption<Value>[];
  /**
   * The height of the control: 32 px, with text of 12 px, or 36 or
   * 40 px, with text of 14 px. `compact`, 36 px, is for a toolbar, beside
   * a Button of the same size. On touch screens (`pointer: coarse`) each
   * segment is at least 44 px tall at every size.
   *
   * @default "md"
   */
  readonly size?: SegmentedControlSize | undefined;
  /**
   * The look of the control: `outline`, a track with a border and a
   * selected segment in a tint of `primary`, or `muted`, a gray track
   * and a selected segment in the color of a card, for a control beside
   * bordered fields and buttons.
   *
   * @default "outline"
   */
  readonly variant?: SegmentedControlVariant | undefined;
  /**
   * The name the selected value is submitted under in a form. Without
   * one, the control uses a generated name, which a natively submitted
   * form would submit too: pass a name in a form.
   */
  readonly name?: string | undefined;
  /**
   * Disables the whole control, for a choice that is not available yet.
   * No segment can be clicked or focused.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root: margin, width, placement in a row. */
  readonly className?: string | undefined;
  /**
   * The `id` of the radio button that Tab reaches: the selected one, or
   * else the first that is not disabled. The ids of the label and of
   * each segment are derived from it. Generated with `useId` when
   * omitted.
   */
  readonly id?: string | undefined;
  /**
   * The radio button that Tab reaches: the selected one, or else the
   * first that is not disabled. Use it to move focus to the control.
   */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * One choice out of a few short options, all visible in one row, of
 * which one is always selected. The segments are native radio buttons
 * with one name: Tab stops at the selected one, and the arrow keys move
 * through them and select as they go. Nothing slides: the selected
 * segment is the one with the fill.
 */
function SegmentedControl<Value extends string>(
  props: SegmentedControlProps<Value>,
): ReactNode {
  const { onValueChange, options } = props;
  const id = useControlId(props.id);
  const reached = radioReached(options, props.value);
  const classNames = segmentedControlRecipe({
    classNames: { root: props.className },
    labelHidden: props.labelHidden,
    size: props.size,
    variant: props.variant,
  });

  return (
    <GroupFieldset
      classNames={classNames}
      data={dataAttributesOf(props)}
      disabled={props.disabled ?? false}
      id={id}
      label={props.label}
      role="radiogroup"
    >
      {/* Firefox stops Tab at what scrolls, before what it holds: the
          track is no stop of its own. Disabled, it takes no focus from
          a pointer either. */}
      <div
        className={classNames.list}
        data-part="list"
        tabIndex={props.disabled === true ? undefined : NO_STOP}
      >
        {options.map((option: SegmentOption<Value>, at: number) => (
          <SegmentItem
            checked={option.value === props.value}
            classNames={classNames}
            id={`${id}-${at}`}
            key={option.value}
            name={props.name ?? id}
            onChange={choiceTeller(options, onValueChange)}
            option={option}
            reached={option === reached ? { id, ref: props.ref } : undefined}
          />
        ))}
      </div>
    </GroupFieldset>
  );
}

export { SegmentedControl };
export type { SegmentedControlProps };
