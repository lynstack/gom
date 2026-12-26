/**
 * What an app imports as `@lynstack/gom-react/textarea`: Textarea, which
 * runs in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Textarea } from "./textarea.tsx";
export type { TextareaProps } from "./textarea.tsx";
export { textareaRecipe } from "@lynstack/gom-core/textarea";
