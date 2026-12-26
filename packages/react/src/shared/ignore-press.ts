import type { MouseEvent } from "react";

/**
 * What a control that is busy does with a press: nothing. It also keeps
 * a submit button, pressed or by Enter in a field, from submitting its
 * form.
 */
function ignorePress(event: MouseEvent): void {
  event.preventDefault();
}

export { ignorePress };
