import { LIST_SPECIMENS } from "@/specimens/list-stills.tsx";
import type { ReactNode } from "react";
import { SpecimenDialog } from "@/specimens/specimen-dialog.tsx";
import { SpecimenMenu } from "@/specimens/specimen-menu.tsx";
import { SpecimenPopover } from "@/specimens/specimen-popover.tsx";
import { SpecimenSheet } from "@/specimens/specimen-sheet.tsx";
import { SpecimenSidebar } from "@/specimens/specimen-sidebar.tsx";
import { SpecimenToast } from "@/specimens/specimen-toast.tsx";
import { SpecimenTooltip } from "@/specimens/specimen-tooltip.tsx";

/**
 * The components that float, each standing still for its anatomy, by the
 * component's name. One that floats covers the page or shows for a
 * moment, so its anatomy draws it from its recipe, in its frame. So does
 * that of a sidebar, which a phone hides behind a button.
 */
const SPECIMENS: Readonly<Record<string, () => ReactNode>> = {
  ...LIST_SPECIMENS,
  dialog: () => <SpecimenDialog />,
  menu: () => <SpecimenMenu />,
  popover: () => <SpecimenPopover />,
  sheet: () => <SpecimenSheet />,
  sidebar: () => <SpecimenSidebar />,
  toast: () => <SpecimenToast />,
  tooltip: () => <SpecimenTooltip />,
};

/** The component `name` standing still, or nothing when its example is drawn live. */
function specimenOf(name: string): ReactNode {
  return SPECIMENS[name]?.();
}

export { specimenOf };
