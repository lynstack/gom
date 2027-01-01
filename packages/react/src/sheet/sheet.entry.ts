/**
 * What your app imports as `@lynstack/gom-react/sheet`: Sheet, a client
 * component, and its recipe, which a Server Component can call too. This
 * module has no `"use client"`, which would make the recipe client-only.
 */
export { Sheet } from "./sheet.tsx";
export type { SheetProps } from "./sheet-props.ts";
export { SheetBody } from "./sheet-body.tsx";
export { SheetFooter } from "./sheet-footer.tsx";
export type { SheetPartProps } from "./sheet-part-props.ts";
export { sheetRecipe } from "@lynstack/gom-core/sheet";
