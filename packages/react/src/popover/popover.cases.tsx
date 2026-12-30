import {
  busy,
  fitLong,
  nested,
  nestedLast,
  stackedAccents,
  tall,
} from "./popover-states.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { PopoverAbove } from "./examples/above.tsx";
import { PopoverAtTheEnd } from "./examples/at-the-end.tsx";
import { PopoverControls } from "./examples/controls.tsx";
import { PopoverEdgeToEdge } from "./examples/edge-to-edge.tsx";
import { PopoverMustAnswer } from "./examples/must-answer.tsx";
import { PopoverNote } from "./examples/note.tsx";
import { PopoverSizes } from "./examples/sizes.tsx";
import { PopoverWithField } from "./examples/with-field.tsx";

const cases: Cases = [
  exampleOf("controls", <PopoverControls />),
  exampleOf("note", <PopoverNote />),
  exampleOf("with-field", <PopoverWithField />),
  exampleOf("at-the-end", <PopoverAtTheEnd />),
  exampleOf("above", <PopoverAbove />),
  caseOf("stacked-accents", stackedAccents),
  caseOf("tall", tall),
  caseOf("busy", busy),
  caseOf("nested", nested),
  caseOf("nested-last", nestedLast),
  exampleOf("must-answer", <PopoverMustAnswer />),
  exampleOf("sizes", <PopoverSizes />),
  exampleOf("edge-to-edge", <PopoverEdgeToEdge />),
  caseOf("fit-long", fitLong),
];

export { cases };
