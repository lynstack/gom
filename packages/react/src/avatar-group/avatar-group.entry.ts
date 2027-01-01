/**
 * What an app imports as `@lynstack/gom-react/avatar-group`: AvatarGroup
 * and its recipe. Its avatars run in the browser. This module has no
 * `"use client"`, and neither does the group itself, so a server can call
 * both.
 */
export { AvatarGroup } from "./avatar-group.tsx";
export type { AvatarGroupProps, GroupedAvatar } from "./avatar-group.tsx";
export { avatarGroupRecipe } from "@lynstack/gom-core/avatar-group";
export type { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
