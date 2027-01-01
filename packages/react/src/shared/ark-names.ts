import {
  ACCORDION_NAMES,
  AVATAR_GROUP_NAMES,
  AVATAR_NAMES,
  DATA_TABLE_NAMES,
  QR_CODE_NAMES,
  TABLE_NAMES,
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
  COMBOBOX_NAMES,
  FIELD_NAMES,
  FILE_UPLOAD_NAMES,
  PASSWORD_FIELD_NAMES,
  RADIO_GROUP_NAMES,
  SEARCH_FIELD_NAMES,
  SEGMENTED_CONTROL_NAMES,
  SELECT_NAMES,
  SLIDER_NAMES,
  SWITCH_NAMES,
} from "./control-ark-names.ts";
import {
  PAGINATION_NAMES,
  SIDEBAR_NAMES,
  SPLIT_BUTTON_NAMES,
  TOOLBAR_NAMES,
} from "./button-ark-names.ts";
import type { Names } from "./control-ark-names.ts";
import { dialogAnatomy } from "@ark-ui/react/dialog";
import { drawerAnatomy } from "@ark-ui/react/drawer";
import { menuAnatomy } from "@ark-ui/react/menu";
import { popoverAnatomy } from "@ark-ui/react/popover";
import { tabsAnatomy } from "@ark-ui/react/tabs";
import { tooltipAnatomy } from "@ark-ui/react/tooltip";

/** The parts of a window that Ark UI has no name for: its title line, what scrolls, and its actions. */
const OF_A_WINDOW = ["header", "heading", "icon", "body", "footer"];

/** The parts of a box that floats that Ark UI has no name for: what holds its title, and what scrolls. */
const OF_A_BOX = ["heading", "body"];

/**
 * A command palette takes the names of Ark UI's Dialog for its window,
 * and those of a combobox for its list. Ark UI has none for the sign of a
 * search, for what scrolls, nor for the last row.
 */
const COMMAND_PALETTE_NAMES: Names = {
  ark: [...dialogAnatomy.keys(), ...COMBOBOX_NAMES.ark],
  own: [...COMBOBOX_NAMES.own, "icon", "body", "itemShortcut", "footer"],
};

/**
 * The names that the parts of each recipe may have, by the name of the
 * recipe. The parts' test reads it: a part has the name Ark UI gives it,
 * and a name of our own only where Ark UI has none. Those of the
 * controls that come with their words, those of the sets of buttons, those
 * of what tells the user something, and those of what only shows, are each
 * in a module of their own.
 */
const ARK_NAMES: Readonly<Record<string, Names>> = {
  accordionRecipe: ACCORDION_NAMES,
  avatarGroupRecipe: AVATAR_GROUP_NAMES,
  avatarRecipe: AVATAR_NAMES,
  bannerRecipe: BANNER_NAMES,
  checkboxGroupRecipe: CHECKBOX_GROUP_NAMES,
  checkboxRecipe: CHECKBOX_NAMES,
  comboboxRecipe: COMBOBOX_NAMES,
  commandPaletteRecipe: COMMAND_PALETTE_NAMES,
  dataTableRecipe: DATA_TABLE_NAMES,
  dialogRecipe: { ark: dialogAnatomy.keys(), own: OF_A_WINDOW },
  fileUploadRecipe: FILE_UPLOAD_NAMES,
  menuRecipe: { ark: menuAnatomy.keys(), own: ["shortcut"] },
  paginationRecipe: PAGINATION_NAMES,
  passwordFieldRecipe: PASSWORD_FIELD_NAMES,
  popoverRecipe: { ark: popoverAnatomy.keys(), own: OF_A_BOX },
  progressBarRecipe: PROGRESS_BAR_NAMES,
  qrCodeRecipe: QR_CODE_NAMES,
  radioGroupRecipe: RADIO_GROUP_NAMES,
  searchFieldRecipe: SEARCH_FIELD_NAMES,
  segmentedControlRecipe: SEGMENTED_CONTROL_NAMES,
  selectRecipe: SELECT_NAMES,
  sheetRecipe: { ark: drawerAnatomy.keys(), own: OF_A_WINDOW },
  sidebarRecipe: SIDEBAR_NAMES,
  sliderRecipe: SLIDER_NAMES,
  splitButtonRecipe: SPLIT_BUTTON_NAMES,
  statusScreenRecipe: STATUS_SCREEN_NAMES,
  switchRecipe: SWITCH_NAMES,
  tableRecipe: TABLE_NAMES,
  tabsRecipe: { ark: tabsAnatomy.keys(), own: [] },
  textFieldRecipe: FIELD_NAMES,
  textareaRecipe: FIELD_NAMES,
  toastRecipe: TOAST_NAMES,
  toolbarRecipe: TOOLBAR_NAMES,
  tooltipRecipe: { ark: tooltipAnatomy.keys(), own: [] },
};

export { ARK_NAMES };
