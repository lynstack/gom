import type { SyntheticEvent } from "react";

/** A control that holds text: an input or a text area. */
type Typed = HTMLInputElement | HTMLTextAreaElement;

/**
 * What a control that holds text does with a change: it hands the event
 * to the app's own `onChange`, as the browser's control does and as a
 * form library asks, then what the control holds to `onValueChange`.
 * Either may be left out.
 */
function tellChange<Changed extends SyntheticEvent<Typed>>(
  onChange: ((event: Changed) => void) | undefined,
  onValueChange: ((value: string) => void) | undefined,
): (event: Changed) => void {
  return (event: Changed): void => {
    onChange?.(event);
    onValueChange?.(event.currentTarget.value);
  };
}

export { tellChange };
