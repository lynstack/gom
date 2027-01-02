import { caseOf, exampleOf } from "#src/shared/cases.ts";
import {
  everything,
  loading,
  loadingMore,
  longList,
  stackedAccents,
} from "./command-palette-states.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { CommandPaletteCommands } from "./examples/commands.tsx";
import { CommandPaletteFromAServer } from "./examples/from-a-server.tsx";
import { CommandPaletteLinks } from "./examples/links.tsx";
import { CommandPaletteOpensADialog } from "./examples/opens-a-dialog.tsx";
import { CommandPaletteRecent } from "./examples/recent.tsx";
import { CommandPaletteVagueLabels } from "./examples/vague-labels.tsx";

const cases: Cases = [
  exampleOf("commands", <CommandPaletteCommands />),
  exampleOf("links", <CommandPaletteLinks />),
  exampleOf("opens-a-dialog", <CommandPaletteOpensADialog />),
  exampleOf("from-a-server", <CommandPaletteFromAServer />),
  exampleOf("recent", <CommandPaletteRecent />),
  exampleOf("vague-labels", <CommandPaletteVagueLabels />),
  caseOf("everything", everything),
  caseOf("long-list", longList),
  caseOf("loading", loading),
  caseOf("loading-more", loadingMore),
  caseOf("stacked-accents", stackedAccents),
];

export { cases };
