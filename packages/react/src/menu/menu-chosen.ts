import type { Context } from "react";
import { createContext } from "react";

function nothing(): void {
  // Outside a menu there is no one to tell.
}

/**
 * Tells a menu that a person made a choice in it, or in a menu of more
 * that one of its items opens.
 */
const MenuChosen: Context<() => void> = createContext(nothing);

export { MenuChosen };
