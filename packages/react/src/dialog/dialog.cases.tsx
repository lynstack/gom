import {
  cancelsInside,
  fromMenu,
  holdsMore,
  leaves,
} from "./dialog-tested.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { DialogAlert } from "./examples/alert.tsx";
import { DialogLongBody } from "./examples/long-body.tsx";
import { DialogQuestion } from "./examples/question.tsx";
import { DialogSizes } from "./examples/sizes.tsx";
import { DialogStackedAccents } from "./examples/stacked-accents.tsx";
import { DialogVagueActions } from "./examples/vague-actions.tsx";
import { DialogWithField } from "./examples/with-field.tsx";

const cases: Cases = [
  exampleOf("with-field", <DialogWithField />),
  exampleOf("question", <DialogQuestion />),
  exampleOf("long-body", <DialogLongBody />),
  caseOf("stacked-accents", <DialogStackedAccents />),
  exampleOf("vague-actions", <DialogVagueActions />),
  exampleOf("sizes", <DialogSizes />),
  exampleOf("alert", <DialogAlert />),
  caseOf("holds-more", holdsMore),
  caseOf("from-menu", fromMenu),
  caseOf("leaves", leaves),
  caseOf("cancels-inside", cancelsInside),
];

export { cases };
