import { describedBy, descriptionId, errorId, labelId } from "./field-ids.ts";
import type { DataAttributes } from "./data-attributes.ts";
import type { ReactNode } from "react";

/** The classes of the group and of its words, as its recipe gives them. */
interface GroupFieldsetClasses {
  readonly root: string;
  readonly text: string;
  readonly label: string;
  /** Left out by a group that takes no description. */
  readonly helperText?: string | undefined;
  /** Left out by a group that takes no error. */
  readonly errorText?: string | undefined;
}

/** What a GroupFieldset takes: the words of the group, and its controls. */
interface GroupFieldsetProps {
  readonly classNames: GroupFieldsetClasses;
  /**
   * The id of the group, which the ids of its words are made from: the
   * app's own, or one that no other group of the page has.
   */
  readonly id: string;
  readonly label: ReactNode;
  readonly description?: ReactNode;
  readonly error?: ReactNode;
  /**
   * What a screen reader meets the group as: a radio group, when its
   * controls are radio buttons of one name. Left out, the `<fieldset>`
   * keeps its own role, a group.
   */
  readonly role?: "radiogroup";
  /** A radio group needs a choice: it says so, as each of its radio buttons does. */
  readonly required?: boolean;
  /**
   * A change of the group is being saved: the group reads as disabled,
   * by `aria-disabled="true"`, which its words are dimmed by, and its
   * controls keep the focus. They say so themselves too.
   */
  readonly busy?: boolean;
  /** No control of the group takes a press or the focus. */
  readonly disabled: boolean;
  /** The app's own attributes, which the root wears under the group's own. */
  readonly data: DataAttributes;
  /** The controls, which stand between the words and the error. */
  readonly children: ReactNode;
}

/**
 * The column of a group of native controls under one label, radio
 * buttons of one name or checkboxes: a `<fieldset>`, which disables
 * every control it holds. Its label names it, since a `<label>` cannot
 * name a `<fieldset>`, and its description and its error, when it takes
 * them, describe it, as those of a field describe its control: a
 * control of the group is described by them too, by the group's
 * `describedBy`, for a screen reader that meets the control and not the
 * group. Only a radio group says that it is invalid, or required: ARIA
 * 1.2 keeps both for that role and neither for a group, whose controls
 * say so themselves.
 */
function GroupFieldset(props: GroupFieldsetProps): ReactNode {
  const { classNames, description, error, id } = props;
  const invalid = Boolean(error);
  const says = props.role === "radiogroup";
  return (
    <fieldset
      {...props.data}
      aria-describedby={describedBy(id, description, error)}
      aria-disabled={props.busy === true ? true : undefined}
      aria-invalid={says && invalid ? true : undefined}
      aria-labelledby={labelId(id)}
      aria-required={says && props.required === true ? true : undefined}
      className={classNames.root}
      data-part="root"
      disabled={props.disabled}
      role={props.role}
    >
      <div className={classNames.text} data-part="text">
        <span className={classNames.label} data-part="label" id={labelId(id)}>
          {props.label}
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
      </div>
      {props.children}
      {invalid && (
        <span
          className={classNames.errorText}
          data-part="error-text"
          id={errorId(id)}
        >
          {error}
        </span>
      )}
    </fieldset>
  );
}

export { GroupFieldset };
