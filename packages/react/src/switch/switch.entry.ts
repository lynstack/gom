/**
 * What an app imports as `@lynstack/gom-react/switch`: Switch, which runs
 * in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Switch } from "./switch.tsx";
export type { SwitchProps } from "./switch.tsx";
export { switchRecipe } from "@lynstack/gom-core/switch";
