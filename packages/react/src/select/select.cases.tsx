import {
  atTheBottom,
  chosen,
  compact,
  disabled,
  empty,
  inADialog,
  labelHiddenDescribed,
  longLabel,
  none,
  reset,
  stackedAccents,
} from "./select-states.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SelectBusy } from "./examples/busy.tsx";
import { SelectFewOptions } from "./examples/few-options.tsx";
import { SelectGroups } from "./examples/groups.tsx";
import { SelectInAForm } from "./examples/in-a-form.tsx";
import { SelectInvalid } from "./examples/invalid.tsx";
import { SelectLabelHidden } from "./examples/label-hidden.tsx";
import { SelectWithDescription } from "./examples/with-description.tsx";
import { SelectWithIcons } from "./examples/with-icons.tsx";

const cases: Cases = [
  exampleOf("with-description", <SelectWithDescription />),
  caseOf("none", none),
  caseOf("chosen", chosen),
  caseOf("compact", compact),
  caseOf("empty", empty),
  exampleOf("invalid", <SelectInvalid />),
  exampleOf("groups", <SelectGroups />),
  exampleOf("with-icons", <SelectWithIcons />),
  exampleOf("in-a-form", <SelectInAForm />),
  exampleOf("busy", <SelectBusy />),
  caseOf("disabled", disabled),
  exampleOf("label-hidden", <SelectLabelHidden />),
  caseOf("label-hidden-described", labelHiddenDescribed),
  caseOf("stacked-accents", stackedAccents),
  caseOf("long-label", longLabel),
  caseOf("at-the-bottom", atTheBottom),
  caseOf("in-a-dialog", inADialog),
  caseOf("form-reset", reset),
  exampleOf("few-options", <SelectFewOptions />),
];

export { cases };
