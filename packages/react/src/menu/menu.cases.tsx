import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { MenuActions } from "./examples/actions.tsx";
import { MenuAtTheEnd } from "./examples/at-the-end.tsx";
import { MenuChoices } from "./examples/choices.tsx";
import { MenuGroups } from "./examples/groups.tsx";
import { MenuLong } from "./examples/long.tsx";
import { MenuOneItem } from "./examples/one-item.tsx";
import { MenuSameValue } from "./examples/same-value.tsx";
import { MenuStackedAccents } from "./examples/stacked-accents.tsx";
import { MenuWithMore } from "./examples/with-more.tsx";

const cases: Cases = [
  exampleOf("actions", <MenuActions />),
  exampleOf("choices", <MenuChoices />),
  exampleOf("with-more", <MenuWithMore />),
  exampleOf("at-the-end", <MenuAtTheEnd />),
  exampleOf("long", <MenuLong />),
  caseOf("stacked-accents", <MenuStackedAccents />),
  exampleOf("groups", <MenuGroups />),
  exampleOf("one-item", <MenuOneItem />),
  caseOf("same-value", <MenuSameValue />),
];

export { cases };
