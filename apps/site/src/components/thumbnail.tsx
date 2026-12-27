import { Drawn } from "@/cases/drawn.tsx";
import type { ReactNode } from "react";
import { firstExampleOf } from "@/docs/doc-source.ts";
import { specimenOf } from "@/specimens/specimens.tsx";
import { stillOf } from "@/specimens/stills.tsx";

/** How a thumbnail renders the example of a component that is rendered live: by the component's name and the example's. */
type Live = (component: string, name: string) => ReactNode;

/** The example rendered at once, with the page. */
function atOnce(component: string, name: string): ReactNode {
  return <Drawn component={component} name={name} />;
}

/** The example a card shows in place of the first of its page, where that one is taller than a card. */
const SHOWN: Readonly<Record<string, string>> = {
  "components/button": "button/one-primary",
};

/**
 * What the card of the component page `slug` shows of it: the first
 * example of its page, unless `SHOWN` names another. An overlay is shown open and standing still, as
 * the site draws it for a rule or for its anatomy, since its example is
 * a button alone until someone opens it. `live` renders any other.
 */
function thumbnailOf(slug: string, live: Live = atOnce): ReactNode {
  const example = SHOWN[slug] ?? firstExampleOf(slug) ?? "";
  const [component = "", name = ""] = example.split("/");
  if (name === "") {
    return undefined;
  }
  return stillOf(example) ?? specimenOf(component) ?? live(component, name);
}

export { thumbnailOf };
export type { Live };
