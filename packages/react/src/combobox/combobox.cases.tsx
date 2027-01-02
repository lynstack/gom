import {
  atTheBottom,
  chosen,
  compact,
  creates,
  disabled,
  inADialog,
  labelHiddenDescribed,
  loading,
  none,
  reset,
  several,
  severalBusy,
  severalEmpty,
  stackedAccents,
  withIcons,
} from "./combobox-states.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import {
  clearable,
  inAForm,
  invalid,
  labelHidden,
  saving,
} from "./combobox-fields.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { ComboboxCreates } from "./examples/create.tsx";
import { ComboboxFewOptions } from "./examples/few-options.tsx";
import { ComboboxFromAServer } from "./examples/from-a-server.tsx";
import { ComboboxGroups } from "./examples/groups.tsx";
import { ComboboxSeveral } from "./examples/several.tsx";
import { ComboboxWithDescription } from "./examples/with-description.tsx";

const cases: Cases = [
  exampleOf("with-description", <ComboboxWithDescription />),
  exampleOf("several", <ComboboxSeveral />),
  exampleOf("groups", <ComboboxGroups />),
  exampleOf("create", <ComboboxCreates />),
  exampleOf("from-a-server", <ComboboxFromAServer />),
  exampleOf("clearable", clearable),
  exampleOf("invalid", invalid),
  exampleOf("saving", saving),
  exampleOf("label-hidden", labelHidden),
  exampleOf("in-a-form", inAForm),
  exampleOf("few-options", <ComboboxFewOptions />),
  caseOf("none", none),
  caseOf("chosen", chosen),
  caseOf("compact", compact),
  caseOf("chips", several),
  caseOf("chips-none", severalEmpty),
  caseOf("chips-busy", severalBusy),
  caseOf("with-icons", withIcons),
  caseOf("disabled", disabled),
  caseOf("loading", loading),
  caseOf("creates", creates),
  caseOf("label-hidden-described", labelHiddenDescribed),
  caseOf("stacked-accents", stackedAccents),
  caseOf("at-the-bottom", atTheBottom),
  caseOf("in-a-dialog", inADialog),
  caseOf("form-reset", reset),
];

export { cases };
