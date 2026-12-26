import { CheckIcon } from "#src/shared/check-icon.tsx";
import { DashIcon } from "#src/shared/dash-icon.tsx";
import type { ReactNode } from "react";

/** What a CheckboxBox takes: the classes of the box and of its mark, and which mark it holds. */
interface CheckboxBoxProps {
  readonly classNames: Readonly<Record<"control" | "indicator", string>>;
  /** The mark is a line, of a checkbox that is mixed, and a check otherwise. */
  readonly mixed: boolean;
}

/**
 * The box that is drawn for the native input of a checkbox, with its
 * mark: a check, or a line when the checkbox is mixed. The classes show
 * the mark only while the box is checked, or mixed.
 */
function CheckboxBox(props: CheckboxBoxProps): ReactNode {
  const { classNames } = props;
  return (
    <span className={classNames.control} data-part="control">
      <span className={classNames.indicator} data-part="indicator">
        {props.mixed ? <DashIcon /> : <CheckIcon />}
      </span>
    </span>
  );
}

export { CheckboxBox };
