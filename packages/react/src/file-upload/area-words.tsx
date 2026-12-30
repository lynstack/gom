import type { ReactNode } from "react";
import { descriptionId } from "#src/shared/field-ids.ts";

/** The words of the area of a FileUpload, as the component takes them. */
interface AreaText {
  readonly action: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly dropText?: ReactNode | undefined;
}

/** The classes of the words, as the recipe of a file upload gives them. */
interface AreaWordsClasses {
  readonly dropText: string;
  readonly helperText: string;
  readonly text: string;
  readonly trigger: string;
}

/** What AreaWords takes: the words, and the input they are about. */
interface AreaWordsProps {
  readonly classNames: AreaWordsClasses;
  readonly id: string;
  readonly words: AreaText;
}

/** The id of the words to press of the area whose input is `id`. */
function actionId(id: string): string {
  return `${id}-action`;
}

/** The words of the area: what to press, what to drop, and the limits. */
function AreaWords(props: AreaWordsProps): ReactNode {
  const { classNames, id, words } = props;
  const { description, dropText } = words;
  return (
    <span className={classNames.text} data-part="text">
      <span>
        <span
          className={classNames.trigger}
          data-part="trigger"
          id={actionId(id)}
        >
          {words.action}
        </span>
        {Boolean(dropText) && (
          <span className={classNames.dropText} data-part="drop-text">
            {" "}
            {dropText}
          </span>
        )}
      </span>
      {Boolean(description) && (
        <span
          className={classNames.helperText}
          data-part="helper-text"
          id={descriptionId(id)}
        >
          {description}
        </span>
      )}
    </span>
  );
}

export { AreaWords, actionId };
export type { AreaText, AreaWordsClasses };
