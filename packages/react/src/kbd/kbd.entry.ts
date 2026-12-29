/**
 * What an app imports as `@lynstack/gom-react/kbd`: a key, the group
 * that holds the keys of one shortcut, and the recipe of each. A server
 * can render them all.
 */
export { Kbd } from "./kbd.tsx";
export type { KbdProps } from "./kbd.tsx";
export { KbdGroup } from "./kbd-group.tsx";
export type { KbdGroupProps } from "./kbd-group.tsx";
export { kbdGroupRecipe, kbdRecipe } from "@lynstack/gom-core/kbd";
