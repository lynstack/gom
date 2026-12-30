/**
 * What an app imports as `@lynstack/gom-react/segmented-control`:
 * SegmentedControl, which runs in the browser, and its recipe, which a
 * server can call too. This module has no `"use client"`, which would
 * put the recipe out of a server's reach.
 */
export { SegmentedControl } from "./segmented-control.tsx";
export type { SegmentedControlProps } from "./segmented-control.tsx";
export type { SegmentOption } from "./segment-option.ts";
export { segmentedControlRecipe } from "@lynstack/gom-core/segmented-control";
export type {
  SegmentedControlSize,
  SegmentedControlVariant,
} from "@lynstack/gom-core/segmented-control";
