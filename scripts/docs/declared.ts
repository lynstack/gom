/** The props that the sources of the binding and of the core declare. */
import { BINDING, CORE } from "../shared/layout.ts";
import { declaredIn, propsTableOf } from "./every-prop.ts";
import { filesOf, read } from "../shared/files.ts";
import { tiedAndUntold } from "./tied-props.ts";

/** What each module of the binding and of the core declares, where a prop's type may be. */
const declared = declaredIn(
  [CORE, BINDING].flatMap((folder: string) =>
    [...filesOf(folder, ".ts"), ...filesOf(folder, ".tsx")].map(
      (file: string) => read(`${folder}/${file}`),
    ),
  ),
);

/** The table of the props that a caller may give the interface `name`, or nothing when no source declares it. */
function propsTable(name: string): string | undefined {
  return propsTableOf(name, declared);
}

/** A problem for each prop that no table shows, as only a rule declares it. */
function propsUntold(): readonly string[] {
  return tiedAndUntold(declared);
}

export { propsTable, propsUntold };
