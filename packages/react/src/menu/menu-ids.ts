import type { Context } from "react";
import { createContext } from "react";

/**
 * The `id` that the group of a menu has in the page: the one its
 * component gave Ark UI, which is the app's when the app gave one. What
 * every menu hands Ark UI as the `id` of its groups.
 */
function groupId(id: string): string {
  return id;
}

/**
 * What stands before the `value` of each choice of one MenuRadioGroup as
 * Ark UI holds it, so that two groups of one menu may each hold a choice
 * of the same `value`: Ark UI finds an item of a menu by its value alone.
 * Empty outside a group.
 */
const RadioScope: Context<string> = createContext("");

export { RadioScope, groupId };
