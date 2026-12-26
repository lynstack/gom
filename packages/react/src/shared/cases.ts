import type { ReactNode } from "react";

/**
 * The language of what a case draws: Vietnamese, as the apps are, for a
 * state that the tests drive, and English, as the docs are, for an
 * example that a page of the docs shows.
 */
type CaseLanguage = "en" | "vi";

/** One case of a component: its name, what it draws with fixed props, and the language of its words. */
interface Case {
  readonly name: string;
  readonly drawn: ReactNode;
  readonly lang: CaseLanguage;
}

/**
 * The cases of one component, which its `<name>.cases.tsx` exports as
 * `cases`, in the order they are shown. The site draws each one under
 * the address `<name>/<case>`, and the browser tests drive it there.
 */
type Cases = readonly Case[];

/**
 * The case `name`, which draws `drawn`: a state of the component, with
 * its words in Vietnamese, the first language of the apps.
 */
function caseOf(name: string, drawn: ReactNode): Case {
  return { drawn, lang: "vi", name };
}

/**
 * The example `name`, which draws `drawn`: a case that shows how an app
 * uses the component, from a file of its own under `examples`, which a
 * page of the docs shows above its code. Its words are in English, as
 * the docs are.
 */
function exampleOf(name: string, drawn: ReactNode): Case {
  return { drawn, lang: "en", name };
}

export { caseOf, exampleOf };
export type { CaseLanguage, Cases };
