import { Kbd } from "@lynstack/gom-react/kbd";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { KbdInASentence } from "./examples/in-a-sentence.tsx";
import { KbdInATooltip } from "./examples/in-a-tooltip.tsx";
import { KbdKeys } from "./examples/keys.tsx";
import { KbdOneKey } from "./examples/one-key.tsx";

const cases: Cases = [
  exampleOf("keys", <KbdKeys />),
  exampleOf("in-a-sentence", <KbdInASentence />),
  exampleOf("in-a-tooltip", <KbdInATooltip />),
  exampleOf("one-key", <KbdOneKey />),
  caseOf("letter", <Kbd>K</Kbd>),
  caseOf("stacked-accents", <Kbd>Phím Ễ Ỗ Ự</Kbd>),
];

export { cases };
