import {
  CHECKBOX_GROUP_NAMES,
  CHECKBOX_NAMES,
  FIELD_NAMES,
  PASSWORD_FIELD_NAMES,
  RADIO_GROUP_NAMES,
  SEGMENTED_CONTROL_NAMES,
  SELECT_NAMES,
  SWITCH_NAMES,
} from "./control-ark-names.ts";
import type { Names } from "./control-ark-names.ts";
import { avatarAnatomy } from "@ark-ui/react/avatar";
import { dialogAnatomy } from "@ark-ui/react/dialog";
import { drawerAnatomy } from "@ark-ui/react/drawer";
import { menuAnatomy } from "@ark-ui/react/menu";
import { popoverAnatomy } from "@ark-ui/react/popover";
import { tabsAnatomy } from "@ark-ui/react/tabs";
import { toastAnatomy } from "@ark-ui/react/toast";
import { toggleGroupAnatomy } from "@ark-ui/react/toggle-group";
import { tooltipAnatomy } from "@ark-ui/react/tooltip";

/** The parts of a window that Ark UI has no name for: its title line, what scrolls, and its actions. */
const OF_A_WINDOW = ["header", "heading", "icon", "body", "footer"];

/** The parts of a box that floats that Ark UI has no name for: what holds its title, and what scrolls. */
const OF_A_BOX = ["heading", "body"];

/**
 * A banner is built on no part of Ark UI. Its parts take the names that
 * Ark UI gives the like parts of its Toast, a message with a title and
 * a button that closes, and `indicator`, which it gives the sign of a
 * state, as in its Checkbox. Ark UI has no name for the rest: what holds
 * the words and the action, the words, the message as an app's own
 * content, where the app's button stands, and the cross.
 */
const BANNER_NAMES: Names = {
  ark: [...toastAnatomy.keys(), "indicator"],
  own: ["body", "words", "message", "action", "icon"],
};

/**
 * A status screen is built on no part of Ark UI either. Its parts take
 * the names that Ark UI gives the like parts of its Toast, a title and a
 * description, and `indicator`, as a banner's do. Ark UI has no name for
 * where the app's buttons stand, nor for where what it kept does.
 */
const STATUS_SCREEN_NAMES: Names = {
  ark: [...toastAnatomy.keys(), "indicator"],
  own: ["action", "body"],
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

/**
 * The names that the parts of each recipe may have, by the name of the
 * recipe. The parts' test reads it: a part has the name Ark UI gives it,
 * and a name of our own only where Ark UI has none. Those of the
 * controls that come with their words are in a module of their own.
 */
const ARK_NAMES: Readonly<Record<string, Names>> = {
  // Ark UI has no name for where the app's own sign stands.
  avatarRecipe: { ark: avatarAnatomy.keys(), own: ["mark"] },
  bannerRecipe: BANNER_NAMES,
  checkboxGroupRecipe: CHECKBOX_GROUP_NAMES,
  checkboxRecipe: CHECKBOX_NAMES,
  dialogRecipe: { ark: dialogAnatomy.keys(), own: OF_A_WINDOW },
  menuRecipe: { ark: menuAnatomy.keys(), own: [] },
  passwordFieldRecipe: PASSWORD_FIELD_NAMES,
  popoverRecipe: { ark: popoverAnatomy.keys(), own: OF_A_BOX },
  radioGroupRecipe: RADIO_GROUP_NAMES,
  segmentedControlRecipe: SEGMENTED_CONTROL_NAMES,
  selectRecipe: SELECT_NAMES,
  sheetRecipe: { ark: drawerAnatomy.keys(), own: OF_A_WINDOW },
  statusScreenRecipe: STATUS_SCREEN_NAMES,
  switchRecipe: SWITCH_NAMES,
  tabsRecipe: { ark: tabsAnatomy.keys(), own: [] },
  textFieldRecipe: FIELD_NAMES,
  textareaRecipe: FIELD_NAMES,
  toastRecipe: {
    ark: toastAnatomy.keys(),
    own: ["mark", "body", "words", "icon", "clearTrigger"],
  },
  toolbarRecipe: TOOLBAR_NAMES,
  tooltipRecipe: { ark: tooltipAnatomy.keys(), own: [] },
};

export { ARK_NAMES };
