import type { ReactNode } from "react";

/** The classes of the first line, as the recipe of a slider gives them. */
interface SliderTextClasses {
  readonly label: string;
  readonly text: string;
  readonly valueText: string;
}

/** What SliderText takes: the label with its id, which names the input, and the value as text. */
interface SliderTextProps {
  readonly classNames: SliderTextClasses;
  readonly label: ReactNode;
  readonly labelId: string;
  readonly valueText: string;
}

/**
 * The first line of a slider: its label, and its value at the end. The
 * value is hidden from a screen reader, which reads it from the input.
 */
function SliderText(props: SliderTextProps): ReactNode {
  const { classNames } = props;
  return (
    <span className={classNames.text} data-part="text">
      <span className={classNames.label} data-part="label" id={props.labelId}>
        {props.label}
      </span>
      <span
        aria-hidden="true"
        className={classNames.valueText}
        data-part="value-text"
      >
        {props.valueText}
      </span>
    </span>
  );
}

export { SliderText };
