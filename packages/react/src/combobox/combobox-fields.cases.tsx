import { ComboboxClearable } from "./examples/clearable.tsx";
import { ComboboxInAForm } from "./examples/in-a-form.tsx";
import { ComboboxInvalid } from "./examples/invalid.tsx";
import { ComboboxLabelHidden } from "./examples/label-hidden.tsx";
import { ComboboxSaving } from "./examples/saving.tsx";
import type { ReactNode } from "react";

/** The examples of a combobox as a field of a form: with its error, its clear button, and its states. */
const clearable: ReactNode = <ComboboxClearable />;
const inAForm: ReactNode = <ComboboxInAForm />;
const invalid: ReactNode = <ComboboxInvalid />;
const labelHidden: ReactNode = <ComboboxLabelHidden />;
const saving: ReactNode = <ComboboxSaving />;

export { clearable, inAForm, invalid, labelHidden, saving };
