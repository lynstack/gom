import type { DataAttributes } from "./data-attributes.ts";
import { FieldWords } from "./field-words.tsx";
import type { FieldWordsClasses } from "./field-words.tsx";
import type { ReactNode } from "react";

/** The classes of the column and of the words around a control, as its recipe gives them. */
interface FieldFrameClasses extends FieldWordsClasses {
  readonly root: string;
  readonly label: string;
}

/** What a FieldFrame takes: the words, and the control they are about. */
interface FieldFrameProps {
  readonly classNames: FieldFrameClasses;
  /** What the app writes on the column for its own use. */
  readonly data?: DataAttributes | undefined;
  /**
   * Whether the control is disabled. The column then says so too, for
   * what is dimmed with the control: a description, a prefix.
   */
  readonly disabled?: boolean | undefined;
  /** The id of the control, which the label points at. */
  readonly id: string;
  readonly label: ReactNode;
  readonly description: ReactNode;
  readonly error: ReactNode;
  /** The control: an input or a text area, which wears `id`. */
  readonly children: ReactNode;
}

/**
 * A field: the frame of label, description and error around one control,
 * as the word is used in Ark UI and in shadcn/ui. It is the column that
 * every control which takes typing stands in, a TextField and a Textarea
 * today: the label and the description above the control, and the error
 * under it, each with the id that the control is described by.
 */
function FieldFrame(props: FieldFrameProps): ReactNode {
  const { children, classNames, data, description, error, id, label } = props;
  return (
    <div
      {...data}
      aria-disabled={props.disabled === true ? true : undefined}
      className={classNames.root}
      data-part="root"
    >
      <FieldWords
        classNames={classNames}
        description={description}
        error={error}
        id={id}
        label={
          <label className={classNames.label} data-part="label" htmlFor={id}>
            {label}
          </label>
        }
      >
        {children}
      </FieldWords>
    </div>
  );
}

export { FieldFrame };
