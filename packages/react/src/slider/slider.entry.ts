/**
 * What an app imports as `@lynstack/gom-react/slider`: Slider, which runs
 * in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Slider } from "./slider.tsx";
export type { SliderProps } from "./slider.tsx";
export { sliderRecipe } from "@lynstack/gom-core/slider";
