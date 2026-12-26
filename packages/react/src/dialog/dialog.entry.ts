/**
 * What your app imports as `@lynstack/gom-react/dialog`: Dialog, a client
 * component, and its recipe, which a Server Component can call too. This
 * module has no `"use client"`, which would make the recipe client-only.
 */
export { Dialog } from "./dialog.tsx";
export type { DialogProps } from "./dialog.tsx";
export { DialogBody } from "./dialog-body.tsx";
export { DialogFooter } from "./dialog-footer.tsx";
export type { DialogPartProps } from "./dialog-part-props.ts";
export { dialogRecipe } from "@lynstack/gom-core/dialog";
export type { DialogSize } from "@lynstack/gom-core/dialog";
