import type { Names } from "./control-ark-names.ts";
import { menuAnatomy } from "@ark-ui/react/menu";
import { toastAnatomy } from "@ark-ui/react/toast";
import { toggleGroupAnatomy } from "@ark-ui/react/toggle-group";

/**
 * A split button is built on no part of Ark UI. Its parts take the names
 * of its Menu, a trigger with an arrow in it, and `actionTrigger`, which
 * it gives the button of an action in its Toast.
 */
const SPLIT_BUTTON_NAMES: Names = {
  ark: [...menuAnatomy.keys(), ...toastAnatomy.keys()],
  own: [],
};

/**
 * A toolbar is built on no part of Ark UI, which has none. Its parts
 * take the names that Ark UI gives the like parts of its ToggleGroup, a
 * row of buttons that the arrows move among, and of its Menu, which has
 * a line between two sets.
 */
const TOOLBAR_NAMES: Names = {
  ark: [...toggleGroupAnatomy.keys(), ...menuAnatomy.keys()],
  own: [],
};

export { SPLIT_BUTTON_NAMES, TOOLBAR_NAMES };
