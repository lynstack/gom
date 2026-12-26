import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { TabsMany } from "./examples/many.tsx";
import { TabsSecond } from "./examples/second.tsx";
import { TabsSections } from "./examples/sections.tsx";
import { TabsStackedAccents } from "./examples/stacked-accents.tsx";
import { TabsValues } from "./examples/values.tsx";
import { TabsVertical } from "./examples/vertical.tsx";
import { TabsVerticalStackedAccents } from "./examples/vertical-stacked-accents.tsx";
import { TabsWithField } from "./examples/with-field.tsx";
import { TabsWithIcons } from "./examples/with-icons.tsx";

const cases: Cases = [
  exampleOf("sections", <TabsSections />),
  exampleOf("with-icons", <TabsWithIcons />),
  exampleOf("many", <TabsMany />),
  exampleOf("vertical", <TabsVertical />),
  exampleOf("with-field", <TabsWithField />),
  caseOf("stacked-accents", <TabsStackedAccents />),
  caseOf("second", <TabsSecond />),
  caseOf("vertical-stacked-accents", <TabsVerticalStackedAccents />),
  exampleOf("values", <TabsValues />),
];

export { cases };
