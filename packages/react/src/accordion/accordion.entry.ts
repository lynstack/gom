/**
 * What an app imports as `@lynstack/gom-react/accordion`: Accordion,
 * AccordionItem and AccordionSwitch, which run in the browser, and their recipe, which a
 * server can call too. This module has no `"use client"`, which would put
 * the recipe out of a server's reach.
 */
export { Accordion } from "./accordion.tsx";
export type { AccordionProps } from "./accordion.tsx";
export { AccordionItem } from "./accordion-item.tsx";
export type { AccordionItemProps } from "./accordion-item.tsx";
export { AccordionSwitch } from "./accordion-switch.tsx";
export type { AccordionSwitchProps } from "./accordion-switch.tsx";
export type { AccordionHeadingLevel } from "./accordion-style.ts";
export { accordionRecipe } from "@lynstack/gom-core/accordion";
export type {
  AccordionItemVariant,
  AccordionVariant,
} from "@lynstack/gom-core/accordion";
