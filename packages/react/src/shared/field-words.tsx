import { descriptionId, errorId } from "./field-ids.ts";
import type { ReactNode } from "react";

/** The classes of the words around a control, as its recipe gives them. */
interface FieldWordsClasses {
  readonly text: string;
  readonly helperText: string;
  readonly errorText: string;
}

/** What FieldWords takes: the words, and the control they are about. */
interface FieldWordsProps {
  readonly classNames: FieldWordsClasses;
  /** The id of the control, which the ids of its description and of its error are made from. */
  readonly id: string;
  /** The label, as the element that names the control: a `<label>` of it, or the part of Ark UI that is one. */
  readonly label: ReactNode;
  readonly description: ReactNode;
  readonly error: ReactNode;
  /** The control, which stands between the words and the error. */
  readonly children: ReactNode;
}

/**
 * What stands in the column of a field, in the order it is read: the
 * label and the description above the control, and the error under it,
 * the last two with the id that the control is described by. The column
 * itself is whoever draws it: a FieldFrame, or the root of a part of Ark
 * UI, as a Select has.
 */
function FieldWords(props: FieldWordsProps): ReactNode {
  const { children, classNames, description, error, id, label } = props;
  return (
    <>
      <div className={classNames.text} data-part="text">
        {label}
        {Boolean(description) && (
          <span
            className={classNames.helperText}
            data-part="helper-text"
            id={descriptionId(id)}
          >
            {description}
          </span>
        )}
      </div>
      {children}
      {Boolean(error) && (
        <span
          className={classNames.errorText}
          data-part="error-text"
          id={errorId(id)}
        >
          {error}
        </span>
      )}
    </>
  );
}

export { FieldWords };
export type { FieldWordsClasses };
