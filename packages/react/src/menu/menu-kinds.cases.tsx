import { MenuChoices } from "./examples/choices.tsx";
import { MenuLinks } from "./examples/links.tsx";
import { MenuToggles } from "./examples/toggles.tsx";
import type { ReactNode } from "react";

/**
 * The examples of each kind of item that is more than something to do: one
 * of several, on or off, a link. They are handed to the menu's cases,
 * which name them.
 */
const choices: ReactNode = <MenuChoices />;

const links: ReactNode = <MenuLinks />;
const toggles: ReactNode = <MenuToggles />;

export { choices, links, toggles };
