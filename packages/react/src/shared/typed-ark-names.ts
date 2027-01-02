import { comboboxAnatomy } from "@ark-ui/react/combobox";
import { fieldAnatomy } from "@ark-ui/react/field";
import { numberInputAnatomy } from "@ark-ui/react/number-input";
import { passwordInputAnatomy } from "@ark-ui/react/password-input";

/** The names that the parts of one recipe may have: those Ark UI gives, and those that are our own. */
interface Names {
  /** The names Ark UI gives the parts of the component that the recipe is for. */
  readonly ark: readonly string[];
  /** The names of the parts that Ark UI has no name for. */
  readonly own: readonly string[];
}

/** What Ark UI names the words that help and the words that say what is wrong, of any control. */
const WORDS_OF_A_FIELD: readonly string[] = ["helperText", "errorText"];

/** The words of a control, in one column, which Ark UI has no part for. */
const OF_THE_WORDS: readonly string[] = ["text"];

/** What may stand in the box of a field beside its input, which Ark UI has no part for. */
const BESIDE_AN_INPUT = ["icon", "prefix", "suffix"];

/** The names that the parts of the recipe of each field that takes one line of typing may have, and those of a text area. */
const FIELD_NAMES: Names = { ark: fieldAnatomy.keys(), own: OF_THE_WORDS };
/** Ark UI calls the two buttons of a NumberInput its triggers, and has no name for what holds them. */
const NUMBER_FIELD_NAMES: Names = {
  ark: [...numberInputAnatomy.keys(), ...WORDS_OF_A_FIELD],
  own: [...OF_THE_WORDS, ...BESIDE_AN_INPUT, "actions"],
};
const PASSWORD_FIELD_NAMES: Names = {
  ark: [...passwordInputAnatomy.keys(), ...WORDS_OF_A_FIELD],
  own: OF_THE_WORDS,
};
/** Ark UI has no search field: its root and its input take the names of any other. */
const SEARCH_FIELD_NAMES: Names = {
  ark: comboboxAnatomy.keys(),
  own: ["icon", "spinner"],
};
/**
 * Ark UI has no name for what stands in a text field beside its input.
 * The box that holds them takes the name of that of its NumberInput,
 * `control`.
 */
const TEXT_FIELD_NAMES: Names = {
  ark: [...FIELD_NAMES.ark, ...numberInputAnatomy.keys()],
  own: [...OF_THE_WORDS, ...BESIDE_AN_INPUT, "actions"],
};

export {
  FIELD_NAMES,
  NUMBER_FIELD_NAMES,
  OF_THE_WORDS,
  PASSWORD_FIELD_NAMES,
  SEARCH_FIELD_NAMES,
  TEXT_FIELD_NAMES,
  WORDS_OF_A_FIELD,
};
export type { Names };
