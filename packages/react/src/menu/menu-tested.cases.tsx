import { MenuContext } from "./menu-context.cases.tsx";
import { MenuSameValue } from "./menu-same-value.cases.tsx";
import { MenuStackedAccents } from "./menu-stacked-accents.cases.tsx";
import type { ReactNode } from "react";

/**
 * What the cases of a menu that its tests alone drive draw. They are
 * handed to the menu's cases from one module, which names them.
 */
const context: ReactNode = <MenuContext />;
const sameValue: ReactNode = <MenuSameValue />;
const stackedAccents: ReactNode = <MenuStackedAccents />;

export { context, sameValue, stackedAccents };
