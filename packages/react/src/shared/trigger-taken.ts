import { useEffect } from "react";

import { warnInDevelopment } from "./dev-warning.ts";

/**
 * Warns in development when the button of `component`, a Menu or a
 * Popover, is not in the page under `id`, the id that the component gave
 * it: the component then finds no button, and neither opens nor places
 * what floats. It is so for a button that has an `id` of its own, for a
 * Fragment, and for a component that does not put the props it is given
 * on its element.
 */
function useTriggerTaken(id: string, component: string): void {
  useEffect(() => {
    if (document.querySelector(`[id="${id}"]`) === null) {
      warnInDevelopment(
        `Gốm: the trigger of a ${component} did not take the props that the ${component} gave it, so the ${component} cannot find its button. Give trigger one Button or IconButton, or an element or a component that puts the props it is given on its button, with no id of its own, and not a Fragment.`,
      );
    }
  }, [component, id]);
}

export { useTriggerTaken };
