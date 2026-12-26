/**
 * What an app imports as `@lynstack/gom-react/tooltip`: Tooltip, which
 * runs in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Tooltip } from "./tooltip.tsx";
export type { TooltipProps } from "./tooltip.tsx";
export { tooltipRecipe } from "@lynstack/gom-core/tooltip";
