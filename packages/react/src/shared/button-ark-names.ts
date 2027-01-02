import type { Names } from "./control-ark-names.ts";
import { accordionAnatomy } from "@ark-ui/react/accordion";
import { clipboardAnatomy } from "@ark-ui/react/clipboard";
import { menuAnatomy } from "@ark-ui/react/menu";
import { paginationAnatomy } from "@ark-ui/react/pagination";
import { tabsAnatomy } from "@ark-ui/react/tabs";
import { toastAnatomy } from "@ark-ui/react/toast";
import { toggleGroupAnatomy } from "@ark-ui/react/toggle-group";

/**
 * A breadcrumb is built on no part of Ark UI, which has none. Its items
 * and what stands between them take the names of its Menu.
 */
const BREADCRUMB_NAMES: Names = {
  ark: menuAnatomy.keys(),
  own: ["root", "list", "link", "current"],
};

/**
 * A copy button is built on no part of Ark UI, and takes the name of
 * what its Clipboard shows before and after a press.
 */
const COPY_BUTTON_NAMES: Names = {
  ark: clipboardAnatomy.keys(),
  own: ["content"],
};

/**
 * A pagination is built on no part of Ark UI, and takes the names of its
 * Pagination, which has none for the row, for the list of the pages, nor
 * for the number that stands in their place where there is no room.
 */
const PAGINATION_NAMES: Names = {
  ark: paginationAnatomy.keys(),
  own: ["body", "list", "status", "total"],
};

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

/**
 * A sidebar takes the names of Ark UI's Menu for its rows and its groups,
 * those of its Accordion for what a row opens in place, and that of its
 * Tabs for a list.
 */
const SIDEBAR_NAMES: Names = {
  ark: [...menuAnatomy.keys(), ...accordionAnatomy.keys(), "list"],
  own: [
    "header",
    "headerIcon",
    "headerText",
    "body",
    "collapse",
    "footer",
    "submenu",
    "icon",
    "count",
    "mark",
    "itemBody",
    "popoverLabel",
    "popoverBody",
  ],
};

/** The tabs of a view, a row of buttons: every part has the name of Ark UI's. */
const TABS_NAMES: Names = { ark: tabsAnatomy.keys(), own: [] };

export {
  BREADCRUMB_NAMES,
  COPY_BUTTON_NAMES,
  PAGINATION_NAMES,
  SIDEBAR_NAMES,
  SPLIT_BUTTON_NAMES,
  TABS_NAMES,
  TOOLBAR_NAMES,
};
