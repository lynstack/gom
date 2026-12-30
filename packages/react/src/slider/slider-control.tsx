import type { ReactNode, Ref, SyntheticEvent } from "react";

/** The whole of the track, in percent. */
const WHOLE = 100;

/** The classes of the control, as the recipe of a slider gives them. */
interface SliderControlClasses {
  readonly control: string;
  readonly hiddenInput: string;
  readonly rail: string;
  readonly range: string;
  readonly thumb: string;
  readonly track: string;
}

/** What SliderControl takes: the range and the value of its slider, and what its input is given. */
interface SliderControlProps {
  readonly classNames: SliderControlClasses;
  /** The ids of what describes the input, or nothing. */
  readonly describedBy: string | undefined;
  readonly disabled: boolean | undefined;
  readonly id: string;
  /** The id of the label, which alone names the input. */
  readonly labelledBy: string;
  readonly max: number;
  readonly min: number;
  readonly name: string | undefined;
  readonly onValueChange: (value: number) => void;
  readonly ref: Ref<HTMLInputElement> | undefined;
  readonly step: number;
  readonly value: number;
  readonly valueText: string;
}

/**
 * How far `value` is from `min` to `max`, in percent, 0 to 100. In a
 * range that holds nothing, which gives 0 of 0, it is at the start.
 */
function percentOf(value: number, min: number, max: number): number {
  const percent = ((value - min) / (max - min)) * WHOLE;
  return percent > 0 ? Math.min(percent, WHOLE) : 0;
}

/**
 * The track and the thumb of a slider, drawn, and over them the native
 * input that takes the pointer and the keys. The fill and the rail of
 * the thumb stand before their places by what is left to the end.
 */
function SliderControl(props: SliderControlProps): ReactNode {
  const { classNames, max, min, onValueChange, value } = props;
  const placed = { translate: `${percentOf(value, min, max) - WHOLE}%` };

  function tell(event: SyntheticEvent<HTMLInputElement>): void {
    onValueChange(event.currentTarget.valueAsNumber);
  }

  return (
    <span className={classNames.control} data-part="control">
      <span className={classNames.track} data-part="track">
        <span className={classNames.range} data-part="range" style={placed} />
      </span>
      <span className={classNames.rail} data-part="rail" style={placed}>
        <span className={classNames.thumb} data-part="thumb" />
      </span>
      <input
        aria-describedby={props.describedBy}
        aria-labelledby={props.labelledBy}
        aria-valuetext={props.valueText}
        className={classNames.hiddenInput}
        data-part="hidden-input"
        disabled={props.disabled}
        id={props.id}
        max={max}
        min={min}
        name={props.name}
        onChange={tell}
        ref={props.ref}
        step={props.step}
        type="range"
        value={value}
      />
    </span>
  );
}

export { SliderControl };
