import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { choices, links, toggles } from "./menu-kinds.cases.tsx";
import {
  context,
  contextInDialog,
  held,
  opensAnother,
  sameValue,
  stackedAccents,
} from "./menu-tested.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { MenuActions } from "./examples/actions.tsx";
import { MenuAtAPoint } from "./examples/at-a-point.tsx";
import { MenuAtTheEnd } from "./examples/at-the-end.tsx";
import { MenuGroups } from "./examples/groups.tsx";
import { MenuLong } from "./examples/long.tsx";
import { MenuOneItem } from "./examples/one-item.tsx";
import { MenuWithMore } from "./examples/with-more.tsx";

const cases: Cases = [
  exampleOf("actions", <MenuActions />),
  exampleOf("choices", choices),
  exampleOf("toggles", toggles),
  exampleOf("links", links),
  exampleOf("with-more", <MenuWithMore />),
  exampleOf("at-the-end", <MenuAtTheEnd />),
  exampleOf("at-a-point", <MenuAtAPoint />),
  exampleOf("long", <MenuLong />),
  caseOf("stacked-accents", stackedAccents),
  exampleOf("groups", <MenuGroups />),
  exampleOf("one-item", <MenuOneItem />),
  caseOf("same-value", sameValue),
  caseOf("context", context),
  caseOf("context-in-dialog", contextInDialog),
  caseOf("opens-another", opensAnother),
  caseOf("held", held),
];

export { cases };
