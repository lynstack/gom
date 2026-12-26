/**
 * What an app imports as `@lynstack/gom-react/button`: Button, which runs
 * in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Button } from "./button.tsx";
export type { ButtonProps } from "./button.tsx";
export { buttonRecipe } from "@lynstack/gom-core/button";
export type { ButtonSize, ButtonVariant } from "@lynstack/gom-core/button";
