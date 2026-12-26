import { DialogFromMenu } from "./dialog-from-menu.cases.tsx";
import { DialogHoldsMore } from "./dialog-holds-more.cases.tsx";
import { DialogLeaves } from "./dialog-leaves.cases.tsx";
import type { ReactNode } from "react";

/**
 * What the cases of a dialog that its tests alone drive draw: a dialog
 * among what else floats, and one that leaves the page. They are handed
 * to the dialog's cases from one module, which names them.
 */
const fromMenu: ReactNode = <DialogFromMenu />;
const holdsMore: ReactNode = <DialogHoldsMore />;
const leaves: ReactNode = <DialogLeaves />;

export { fromMenu, holdsMore, leaves };
