import type { AccordionVariant } from "@lynstack/gom-core/accordion";
import type { Context } from "react";
import { createContext } from "react";

import type { GivenIds } from "#src/shared/given-ids.ts";
import { createGivenIds } from "#src/shared/given-ids.ts";

/** The level of a heading: the page has the first. */
type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;

/** What an Accordion says of all its items. */
interface AccordionOfItem {
  readonly headingLevel: AccordionHeadingLevel | undefined;
  /** Whether one item is open at most. */
  readonly single: boolean;
  readonly variant: AccordionVariant;
}

/** What the Accordion that an item is in says of it. */
const OfAccordion: Context<AccordionOfItem> = createContext<AccordionOfItem>({
  headingLevel: undefined,
  single: false,
  variant: "plain",
});

/** The ids given to the buttons of the Accordion that an item is in, each by the value of its item. */
const IdsOfAccordion: Context<GivenIds> = createGivenIds();

export { IdsOfAccordion, OfAccordion };
export type { AccordionHeadingLevel, AccordionOfItem };
