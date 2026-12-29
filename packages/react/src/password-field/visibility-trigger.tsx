import { EyeIcon } from "./eye-icon.tsx";
import type { ReactNode } from "react";

/** What a VisibilityTrigger takes: its classes, its name, and the input it shows. */
interface VisibilityTriggerProps {
  readonly className: string;
  /** The id of the input. */
  readonly controls: string;
  readonly disabled: boolean | undefined;
  readonly iconClassName: string;
  readonly label: string;
  readonly onPress: () => void;
  /** Whether the input shows the password now. */
  readonly shown: boolean;
}

/**
 * The button in a password field that shows the password and hides it.
 * Its name says what a press does, so it is not said to be pressed as
 * well: the two together would say the opposite of what is shown.
 */
function VisibilityTrigger(props: VisibilityTriggerProps): ReactNode {
  return (
    <button
      aria-controls={props.controls}
      aria-label={props.label}
      className={props.className}
      data-part="visibility-trigger"
      disabled={props.disabled}
      onClick={props.onPress}
      type="button"
    >
      <EyeIcon className={props.iconClassName} struck={props.shown} />
    </button>
  );
}

export { VisibilityTrigger };
