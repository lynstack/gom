import type { Context } from "react";
import { createContext } from "react";

function nothing(): void {
  // Outside a menu there is no one to tell.
}

/**
 * Tells a menu whether what a person just did in it, or in a menu of more
 * that one of its items opens, is a choice: the toggle of an item that
 * leaves the menu open is none.
 */
const MenuChosen: Context<(chose: boolean) => void> =
  createContext<(chose: boolean) => void>(nothing);

export { MenuChosen };
