import type { ReactNode } from "react";

/** The classes of the words, as the control's recipe gives them. */
interface ControlWordsClasses {
  readonly text: string;
  readonly label: string;
  readonly helperText: string;
  /** Left out by a control that takes no error. */
  readonly errorText?: string | undefined;
}

/** What ControlWords takes: the words of a control, and the ids that its input is named and described by. */
interface ControlWordsProps {
  readonly classNames: ControlWordsClasses;
  readonly label: ReactNode;
  readonly labelId: string;
  readonly description: ReactNode;
  /** The id of the description, or nothing when the control has none: none is drawn then. */
  readonly descriptionId: string | undefined;
  readonly error?: ReactNode;
  /** The id of the error, or nothing when the control has none: none is drawn then. */
  readonly errorId?: string | undefined;
}

/**
 * The words beside the native input of a control that is one line, a
 * switch or a checkbox: its label, its description under it, and under
 * both the error of a control that takes one.
 */
function ControlWords(props: ControlWordsProps): ReactNode {
  const { classNames, descriptionId, errorId } = props;
  return (
    <span className={classNames.text} data-part="text">
      <span className={classNames.label} data-part="label" id={props.labelId}>
        {props.label}
      </span>
      {descriptionId !== undefined && (
        <span
          className={classNames.helperText}
          data-part="helper-text"
          id={descriptionId}
        >
          {props.description}
        </span>
      )}
      {errorId !== undefined && (
        <span
          className={classNames.errorText}
          data-part="error-text"
          id={errorId}
        >
          {props.error}
        </span>
      )}
    </span>
  );
}

export { ControlWords };
