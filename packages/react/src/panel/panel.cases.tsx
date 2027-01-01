import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { openAtFirst, tall } from "./panel-tested.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { PanelActions } from "./examples/actions.tsx";
import { PanelReading } from "./examples/reading.tsx";
import { PanelWithField } from "./examples/with-field.tsx";

const cases: Cases = [
  exampleOf("reading", <PanelReading />),
  exampleOf("with-field", <PanelWithField />),
  exampleOf("actions", <PanelActions />),
  caseOf("open-at-first", openAtFirst),
  caseOf("tall", tall),
];

export { cases };
