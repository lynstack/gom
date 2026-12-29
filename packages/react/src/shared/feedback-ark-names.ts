import type { Names } from "./control-ark-names.ts";
import { progressAnatomy } from "@ark-ui/react/progress";
import { toastAnatomy } from "@ark-ui/react/toast";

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

/** A progress bar takes the names of Ark UI's Progress, which has none for the browser's own `<progress>`: it says its role by itself. */
const PROGRESS_BAR_NAMES: Names = {
  ark: progressAnatomy.keys(),
  own: ["progress"],
};

/** Ark UI has no name for the sign of a toast, for what holds its words and its action, nor for the button that clears them all. */
const TOAST_NAMES: Names = {
  ark: toastAnatomy.keys(),
  own: ["mark", "body", "words", "icon", "clearTrigger"],
};

export { BANNER_NAMES, PROGRESS_BAR_NAMES, STATUS_SCREEN_NAMES, TOAST_NAMES };
