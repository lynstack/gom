import type { ReactNode, SyntheticEvent } from "react";
import { descriptionId, joinedIds, labelId } from "#src/shared/field-ids.ts";
import type { RadioOption } from "./radio-option.ts";
import type { Reached } from "#src/shared/reached.ts";
import { goRoundByKey } from "#src/shared/radio-ends.ts";

/** The classes of the parts of a choice, as the group's recipe gives them. */
interface RadioItemClasses {
  readonly item: string;
  readonly itemHiddenInput: string;
  readonly itemControl: string;
  readonly indicator: string;
  readonly itemContent: string;
  readonly itemText: string;
  readonly itemDescription: string;
}

/** What a RadioItem takes: one choice of a group, and what the group says of it. */
interface RadioItemProps {
  readonly classNames: RadioItemClasses;
  /** An id that no other choice of the page has, which the ids of its words are made from. */
  readonly id: string;
  /** The name of the group, which every one of its choices wears. */
  readonly name: string;
  readonly option: RadioOption;
  /** Whether this choice holds. */
  readonly checked: boolean;
  /** The group needs a choice: the browser asks it of every radio button of one name. */
  readonly required: boolean;
  /** The ids of the group's description and of its error, which describe each of its choices too. */
  readonly describedBy: string | undefined;
  /** Called when a person chooses it, by a press or by the arrows. */
  readonly onChange: (event: SyntheticEvent<HTMLInputElement>) => void;
  /**
   * What the radio button that Tab reaches wears for the app: the
   * group's `ref` and its `id`. Left out by every other choice.
   */
  readonly reached?: Reached | undefined;
}

/**
 * One choice of a RadioGroup: a `<label>` around a native radio button,
 * the circle that is drawn for it, and its words. The button is named by
 * the label of the choice alone, and described by its description, then
 * by what describes its group.
 */
function RadioItem(props: RadioItemProps): ReactNode {
  const { classNames, id, option, reached } = props;
  const described = Boolean(option.description);
  return (
    <label className={classNames.item} data-part="item">
      <input
        aria-describedby={joinedIds(
          described ? descriptionId(id) : undefined,
          props.describedBy,
        )}
        aria-labelledby={labelId(id)}
        checked={props.checked}
        className={classNames.itemHiddenInput}
        data-part="item-hidden-input"
        disabled={option.disabled}
        id={reached?.id}
        name={props.name}
        onChange={props.onChange}
        onKeyDown={goRoundByKey}
        ref={reached?.ref}
        required={props.required}
        type="radio"
        value={option.value}
      />
      <span className={classNames.itemControl} data-part="item-control">
        <span className={classNames.indicator} data-part="indicator" />
      </span>
      <span className={classNames.itemContent} data-part="item-content">
        <span
          className={classNames.itemText}
          data-part="item-text"
          id={labelId(id)}
        >
          {option.label}
        </span>
        {described && (
          <span
            className={classNames.itemDescription}
            data-part="item-description"
            id={descriptionId(id)}
          >
            {option.description}
          </span>
        )}
      </span>
    </label>
  );
}

export { RadioItem };
