import {
  ACCORDION_NAMES,
  AVATAR_NAMES,
  QR_CODE_NAMES,
} from "./display-ark-names.ts";
import {
  BANNER_NAMES,
  PROGRESS_BAR_NAMES,
  STATUS_SCREEN_NAMES,
  TOAST_NAMES,
} from "./feedback-ark-names.ts";
import {
  CHECKBOX_GROUP_NAMES,
  CHECKBOX_NAMES,
  FIELD_NAMES,
  PASSWORD_FIELD_NAMES,
  RADIO_GROUP_NAMES,
  SEGMENTED_CONTROL_NAMES,
  SELECT_NAMES,
  SLIDER_NAMES,
  SPLIT_BUTTON_NAMES,
  SWITCH_NAMES,
} from "./control-ark-names.ts";
import type { Names } from "./control-ark-names.ts";
import { dialogAnatomy } from "@ark-ui/react/dialog";
import { drawerAnatomy } from "@ark-ui/react/drawer";
import { menuAnatomy } from "@ark-ui/react/menu";
import { popoverAnatomy } from "@ark-ui/react/popover";
import { tabsAnatomy } from "@ark-ui/react/tabs";
import { toggleGroupAnatomy } from "@ark-ui/react/toggle-group";
import { tooltipAnatomy } from "@ark-ui/react/tooltip";

/** The parts of a window that Ark UI has no name for: its title line, what scrolls, and its actions. */
const OF_A_WINDOW = ["header", "heading", "icon", "body", "footer"];

/** The parts of a box that floats that Ark UI has no name for: what holds its title, and what scrolls. */
const OF_A_BOX = ["heading", "body"];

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
 * controls that come with their words, those of what tells the user
 * something, and those of what only shows, are each in a module of their
 * own.
 */
const ARK_NAMES: Readonly<Record<string, Names>> = {
  accordionRecipe: ACCORDION_NAMES,
  avatarRecipe: AVATAR_NAMES,
  bannerRecipe: BANNER_NAMES,
  checkboxGroupRecipe: CHECKBOX_GROUP_NAMES,
  checkboxRecipe: CHECKBOX_NAMES,
  dialogRecipe: { ark: dialogAnatomy.keys(), own: OF_A_WINDOW },
  menuRecipe: { ark: menuAnatomy.keys(), own: [] },
  passwordFieldRecipe: PASSWORD_FIELD_NAMES,
  popoverRecipe: { ark: popoverAnatomy.keys(), own: OF_A_BOX },
  progressBarRecipe: PROGRESS_BAR_NAMES,
  qrCodeRecipe: QR_CODE_NAMES,
  radioGroupRecipe: RADIO_GROUP_NAMES,
  segmentedControlRecipe: SEGMENTED_CONTROL_NAMES,
  selectRecipe: SELECT_NAMES,
  sheetRecipe: { ark: drawerAnatomy.keys(), own: OF_A_WINDOW },
  sliderRecipe: SLIDER_NAMES,
  splitButtonRecipe: SPLIT_BUTTON_NAMES,
  statusScreenRecipe: STATUS_SCREEN_NAMES,
  switchRecipe: SWITCH_NAMES,
  tabsRecipe: { ark: tabsAnatomy.keys(), own: [] },
  textFieldRecipe: FIELD_NAMES,
  textareaRecipe: FIELD_NAMES,
  toastRecipe: TOAST_NAMES,
  toolbarRecipe: TOOLBAR_NAMES,
  tooltipRecipe: { ark: tooltipAnatomy.keys(), own: [] },
};

export { ARK_NAMES };
