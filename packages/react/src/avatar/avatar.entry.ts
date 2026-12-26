/**
 * What an app imports as `@lynstack/gom-react/avatar`: Avatar, which
 * runs in the browser, and its recipe, which a server can call too. This
 * module has no `"use client"`, which would put the recipe out of a
 * server's reach.
 */
export { Avatar } from "./avatar.tsx";
export type { AvatarProps } from "./avatar.tsx";
export { avatarRecipe } from "@lynstack/gom-core/avatar";
export type { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
