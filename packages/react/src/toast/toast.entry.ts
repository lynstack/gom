/**
 * What your app imports as `@lynstack/gom-react/toast`: Toaster, a
 * client component, with `toast` and `dismissToast`, which run in the
 * browser, and the recipe of a toast, which a Server Component can call
 * too. This module has no `"use client"`, which would make the recipe
 * client-only.
 */
export { Toaster } from "./toast.tsx";
export type { ToasterProps } from "./toast.tsx";
export { dismissToast, toast } from "./toast-calls.ts";
export type {
  ToastAction,
  ToastOptions,
  ToasterPlacement,
} from "./toast-options.ts";
export { toastRecipe } from "@lynstack/gom-core/toast";
export type { ToastVariant } from "@lynstack/gom-core/toast";
