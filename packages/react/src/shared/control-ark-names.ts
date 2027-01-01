import { checkboxAnatomy } from "@ark-ui/react/checkbox";
import { comboboxAnatomy } from "@ark-ui/react/combobox";
import { fieldAnatomy } from "@ark-ui/react/field";
import { fileUploadAnatomy } from "@ark-ui/react/file-upload";
import { passwordInputAnatomy } from "@ark-ui/react/password-input";
import { radioGroupAnatomy } from "@ark-ui/react/radio-group";
import { segmentGroupAnatomy } from "@ark-ui/react/segment-group";
import { selectAnatomy } from "@ark-ui/react/select";
import { sliderAnatomy } from "@ark-ui/react/slider";
import { switchAnatomy } from "@ark-ui/react/switch";

/** The names that the parts of one recipe may have: those Ark UI gives, and those that are our own. */
interface Names {
  /** The names Ark UI gives the parts of the component that the recipe is for. */
  readonly ark: readonly string[];
  /** The names of the parts that Ark UI has no name for. */
  readonly own: readonly string[];
}

/** What Ark UI names the words that help and the words that say what is wrong, of any control. */
const WORDS_OF_A_FIELD = ["helperText", "errorText"];

/**
 * What Ark UI names the native input that the eye does not see, as
 * `Switch.HiddenInput` and `Checkbox.HiddenInput`. Its anatomy leaves
 * the name out.
 */
const HIDDEN_INPUT = "hiddenInput";

/**
 * What Ark UI names the native radio button that the eye does not see,
 * as `RadioGroup.ItemHiddenInput`. Its anatomy leaves the name out.
 */
const ITEM_HIDDEN_INPUT = "itemHiddenInput";

/** What Ark UI names what holds the items of a row or of a column, in its Tabs. */
const LIST = "list";

/** The words of a choice, which Ark UI has no part for: its description, and what holds it with the label. */
const OF_A_CHOICE = ["itemContent", "itemDescription"];

/** The words of a control, in one column, which Ark UI has no part for. */
const OF_THE_WORDS = ["text"];

/**
 * The names that the parts of the recipe of each control that comes with
 * its words may have. Ark UI's group of checkboxes has no part, so a
 * group of them takes the names of its Checkbox, of its Field and of its
 * Tabs, as a radio group does.
 */
const CHECKBOX_GROUP_NAMES: Names = {
  ark: [...checkboxAnatomy.keys(), ...WORDS_OF_A_FIELD, LIST],
  own: OF_THE_WORDS,
};
const CHECKBOX_NAMES: Names = {
  ark: [...checkboxAnatomy.keys(), ...WORDS_OF_A_FIELD, HIDDEN_INPUT],
  own: OF_THE_WORDS,
};
/** Ark UI has no name for a chip and for what a combobox holds of it, nor for what is marked in an option. */
const COMBOBOX_NAMES: Names = {
  ark: [...comboboxAnatomy.keys(), ...WORDS_OF_A_FIELD],
  own: [
    ...OF_THE_WORDS,
    ...OF_A_CHOICE,
    "inputArea",
    "chipGroup",
    "chip",
    "chipText",
    "chipDeleteTrigger",
    "chipDeleteIcon",
    "actions",
    "clearIcon",
    "indicator",
    "itemIcon",
    "itemMatch",
  ],
};
const FIELD_NAMES: Names = { ark: fieldAnatomy.keys(), own: OF_THE_WORDS };
/**
 * Ark UI has no name for the edge of the area, for its icon, for the
 * words to drop, nor for what stands in a file beside its name and its
 * preview. The sign that a file is done takes the name of that of its
 * Checkbox, `indicator`, as a part of an item.
 */
const FILE_UPLOAD_NAMES: Names = {
  ark: [...fileUploadAnatomy.keys(), ...WORDS_OF_A_FIELD, HIDDEN_INPUT],
  own: [
    ...OF_THE_WORDS,
    "edge",
    "icon",
    "arrow",
    "dropText",
    "itemContent",
    "itemNameStart",
    "itemNameEnd",
    "itemText",
    "itemIndicator",
    "itemDetail",
    "itemErrorText",
    "itemActions",
  ],
};
const PASSWORD_FIELD_NAMES: Names = {
  ark: [...passwordInputAnatomy.keys(), ...WORDS_OF_A_FIELD],
  own: OF_THE_WORDS,
};
const RADIO_GROUP_NAMES: Names = {
  ark: [
    ...radioGroupAnatomy.keys(),
    ...WORDS_OF_A_FIELD,
    ITEM_HIDDEN_INPUT,
    LIST,
  ],
  own: [...OF_THE_WORDS, ...OF_A_CHOICE],
};
/** Ark UI has no search field: its root and its input take the names of any other. */
const SEARCH_FIELD_NAMES: Names = {
  ark: comboboxAnatomy.keys(),
  own: ["icon", "spinner"],
};
const SEGMENTED_CONTROL_NAMES: Names = {
  ark: [...segmentGroupAnatomy.keys(), ITEM_HIDDEN_INPUT, LIST],
  own: OF_THE_WORDS,
};
const SELECT_NAMES: Names = {
  ark: [...selectAnatomy.keys(), ...WORDS_OF_A_FIELD],
  own: OF_THE_WORDS,
};
/** Ark UI has no name for what carries the thumb of a slider along its track. */
const SLIDER_NAMES: Names = {
  ark: [...sliderAnatomy.keys(), ...WORDS_OF_A_FIELD, HIDDEN_INPUT],
  own: [...OF_THE_WORDS, "rail"],
};
const SWITCH_NAMES: Names = {
  ark: [...switchAnatomy.keys(), ...WORDS_OF_A_FIELD, HIDDEN_INPUT],
  own: OF_THE_WORDS,
};

export {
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
};
export type { Names };
