/**
 * What an app imports as `@lynstack/gom-react/status-screen`:
 * StatusScreen, which runs in the browser, and its recipe, which a
 * server can call too. This module has no `"use client"`, which would
 * put the recipe out of a server's reach.
 */
export { StatusScreen } from "./status-screen.tsx";
export type { StatusScreenProps } from "./status-screen.tsx";
export { statusScreenRecipe } from "@lynstack/gom-core/status-screen";
export type { StatusScreenVariant } from "@lynstack/gom-core/status-screen";
