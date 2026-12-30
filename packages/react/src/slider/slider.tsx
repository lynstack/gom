"use client";

import type { ReactNode, Ref } from "react";
import { sliderRecipe } from "@lynstack/gom-core/slider";

import {
  describedBy,
  descriptionId,
  labelId,
  useControlId,
} from "#src/shared/field-ids.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { SliderControl } from "./slider-control.tsx";
import { SliderText } from "./slider-text.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The highest value, unless the app sets another. */
const HIGHEST = 100;

/** The props of a Slider: its label, its value and range, and the callback for a change. */
interface SliderProps extends DataAttributes {
  /**
   * The label: the accessible name of the slider, and the visible text
   * above its track.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually, where the text beside the slider already
   * names it. Screen readers still read it.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text under the label. A screen reader reads it after the value,
   * through `aria-describedby`. Nothing renders for `undefined`, `null`,
   * `false` and `""`.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The value, from `min` to `max`. The slider is controlled: it shows
   * this value. One outside is shown at the nearer end.
   */
  readonly value: number;
  /**
   * The value as text, with its unit, in the user's language: `"1.15×"`,
   * `"60%"`. It is shown at the end of the label's line, and a screen
   * reader reads it in place of the number.
   */
  readonly valueText: string;
  /**
   * Called with the new value on each change, while the user drags too.
   * Set `value` here.
   */
  readonly onValueChange: (value: number) => void;
  /**
   * The lowest value.
   *
   * @default 0
   */
  readonly min?: number | undefined;
  /**
   * The highest value.
   *
   * @default 100
   */
  readonly max?: number | undefined;
  /**
   * The distance between two values, counted from `min`. An arrow key
   * moves by one step.
   *
   * @default 1
   */
  readonly step?: number | undefined;
  /** The name a form submits the value under. Without it, a form submits nothing for the slider. */
  readonly name?: string | undefined;
  /**
   * The native `disabled` attribute: the slider cannot be moved or
   * focused, and a form submits nothing for it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the input. The ids of the label and of the description
   * derive from it, with the suffixes `-label` and `-description`.
   * Without it, React generates one (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<input>`, which is the element that receives focus: use it to move focus to the slider. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * A control that picks one number from a range by feel: a speed, a
 * volume. It is as wide as its container: the label and the value above
 * a track that the user drags a thumb along, or moves with the arrow
 * keys. The accessible name is the label alone, though the root is a
 * `<label>` that holds the other words too: so all of them belong to the
 * slider, and are dimmed with it. For an exact number, use a TextField.
 */
function Slider(props: SliderProps): ReactNode {
  const { description, labelHidden } = props;
  const id = useControlId(props.id);
  const classNames = sliderRecipe({
    classNames: { root: props.className },
    labelHidden,
  });
  return (
    <label
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
    >
      <SliderText
        classNames={classNames}
        label={props.label}
        labelId={labelId(id)}
        valueText={props.valueText}
      />
      {Boolean(description) && (
        <span
          className={classNames.helperText}
          data-part="helper-text"
          id={descriptionId(id)}
        >
          {description}
        </span>
      )}
      <SliderControl
        classNames={classNames}
        describedBy={describedBy(id, description, false)}
        disabled={props.disabled}
        id={id}
        labelledBy={labelId(id)}
        max={props.max ?? HIGHEST}
        min={props.min ?? 0}
        name={props.name}
        onValueChange={props.onValueChange}
        ref={props.ref}
        step={props.step ?? 1}
        value={props.value}
        valueText={props.valueText}
      />
    </label>
  );
}

export { Slider };
export type { SliderProps };
