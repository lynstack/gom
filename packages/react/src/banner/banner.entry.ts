/**
 * What an app imports as `@lynstack/gom-react/banner`: Banner, which
 * runs in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Banner } from "./banner.tsx";
export type {
  BannerBaseProps,
  BannerCloseProps,
  BannerProps,
} from "./banner.tsx";
export { bannerRecipe } from "@lynstack/gom-core/banner";
export type { BannerLayout, BannerVariant } from "@lynstack/gom-core/banner";
