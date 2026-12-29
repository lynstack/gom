import { Dialog, DialogBody } from "@lynstack/gom-react/dialog";
import { CancelsInside } from "#src/shared/cancels-inside.cases.tsx";
import { DialogFromMenu } from "./dialog-from-menu.cases.tsx";
import { DialogHoldsMore } from "./dialog-holds-more.cases.tsx";
import { DialogLeaves } from "./dialog-leaves.cases.tsx";
import type { ReactNode } from "react";

/**
 * What the cases of a dialog that its tests alone drive draw: a dialog
 * among what else floats, one that leaves the page, and one whose field cancels on Escape. They are handed
 * to the dialog's cases from one module, which names them.
 */
const cancelsInside: ReactNode = (
  <CancelsInside body={DialogBody} overlay={Dialog} />
);
const fromMenu: ReactNode = <DialogFromMenu />;
const holdsMore: ReactNode = <DialogHoldsMore />;
const leaves: ReactNode = <DialogLeaves />;

export { cancelsInside, fromMenu, holdsMore, leaves };
