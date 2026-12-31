import type { ComboboxCore, ComboboxState } from "./combobox-state.ts";
import type { ComboboxRootProps } from "@ark-ui/react/combobox";
import { UNSAID } from "#src/shared/results-said.ts";
import { labelId } from "#src/shared/field-ids.ts";

/** What Ark UI's Combobox is given of the state, with what it tells of it. */
type Links = Pick<
  ComboboxRootProps<{ readonly value: string }>,
  | "inputBehavior"
  | "inputValue"
  | "onOpenChange"
  | "onValueChange"
  | "open"
  | "value"
>;

/** What Ark UI's Combobox is given of the props. */
type Rules = Pick<
  ComboboxRootProps<{ readonly value: string }>,
  | "aria-disabled"
  | "closeOnSelect"
  | "disabled"
  | "ids"
  | "invalid"
  | "loading"
  | "multiple"
  | "readOnly"
  | "translations"
>;

/** What Ark UI tells of the text of the input, and of its list: why it changed is a word of its own. */
interface Change {
  readonly reason?: string | undefined;
}

/** What Ark UI's Combobox is given of the state, and what it tells of it. */
function linksOf(core: ComboboxCore, state: ComboboxState): Links {
  return {
    // The first option that a text finds is the active one, and none is
    // while there is no text.
    inputBehavior: state.query === "" ? "none" : "autohighlight",
    inputValue: state.text,
    onOpenChange: (change: Change & { readonly open: boolean }): void => {
      state.show(change.open, change.reason === "escape-key");
    },
    onValueChange: (change: { readonly value: readonly string[] }): void => {
      state.pick(change.value);
    },
    open: state.open,
    value: [...core.values],
  };
}

/** What Ark UI's Combobox is given of the props. */
function rulesOf(core: ComboboxCore, id: string): Rules {
  const { busy = false, disabled = false, error, loadingText } = core.field;
  const multiple = core.removeLabel !== undefined;
  return {
    "aria-disabled": busy || disabled ? true : undefined,
    closeOnSelect: !multiple,
    disabled,
    ids: { input: id, label: labelId(id) },
    invalid: Boolean(error),
    loading: Boolean(loadingText),
    multiple,
    readOnly: busy,
    translations: UNSAID,
  };
}

export { linksOf, rulesOf };
