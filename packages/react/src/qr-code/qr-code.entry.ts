/**
 * What an app imports as `@lynstack/gom-react/qr-code`: QrCode, which
 * runs in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { QrCode } from "./qr-code.tsx";
export type { QrCodeProps } from "./qr-code.tsx";
export { qrCodeRecipe } from "@lynstack/gom-core/qr-code";
export type { QrCodeSize } from "@lynstack/gom-core/qr-code";
