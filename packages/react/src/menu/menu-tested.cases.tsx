import { MenuContext } from "./menu-context.cases.tsx";
import { MenuContextInDialog } from "./menu-context-in-dialog.cases.tsx";
import { MenuHeld } from "./menu-held.cases.tsx";
import { MenuOpensAnother } from "./menu-opens-another.cases.tsx";
import { MenuSameValue } from "./menu-same-value.cases.tsx";
import { MenuStackedAccents } from "./menu-stacked-accents.cases.tsx";
import type { ReactNode } from "react";

/**
 * What the cases of a menu that its tests alone drive draw. They are
 * handed to the menu's cases from one module, which names them.
 */
const context: ReactNode = <MenuContext />;

const contextInDialog: ReactNode = <MenuContextInDialog />;

const held: ReactNode = <MenuHeld />;
const opensAnother: ReactNode = <MenuOpensAnother />;
const sameValue: ReactNode = <MenuSameValue />;
const stackedAccents: ReactNode = <MenuStackedAccents />;

export {
  context,
  contextInDialog,
  held,
  opensAnother,
  sameValue,
  stackedAccents,
};
