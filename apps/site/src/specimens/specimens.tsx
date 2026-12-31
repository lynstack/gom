import type { ReactNode } from "react";
import { SpecimenCombobox } from "@/specimens/specimen-combobox.tsx";
import { SpecimenCommandPalette } from "@/specimens/specimen-command-palette.tsx";
import { SpecimenDialog } from "@/specimens/specimen-dialog.tsx";
import { SpecimenMenu } from "@/specimens/specimen-menu.tsx";
import { SpecimenPopover } from "@/specimens/specimen-popover.tsx";
import { SpecimenSelect } from "@/specimens/specimen-select.tsx";
import { SpecimenSheet } from "@/specimens/specimen-sheet.tsx";
import { SpecimenToast } from "@/specimens/specimen-toast.tsx";
import { SpecimenTooltip } from "@/specimens/specimen-tooltip.tsx";

/**
 * The components that float, each standing still for its anatomy, by the
 * component's name. One that floats covers the page or shows for a
 * moment, so its anatomy draws it from its recipe, in its frame.
 */
const SPECIMENS: Readonly<Record<string, () => ReactNode>> = {
  combobox: () => <SpecimenCombobox />,
  "command-palette": () => <SpecimenCommandPalette />,
  dialog: () => <SpecimenDialog />,
  menu: () => <SpecimenMenu />,
  popover: () => <SpecimenPopover />,
  select: () => <SpecimenSelect />,
  sheet: () => <SpecimenSheet />,
  toast: () => <SpecimenToast />,
  tooltip: () => <SpecimenTooltip />,
};

/** The component `name` standing still, or nothing when its example is drawn live. */
function specimenOf(name: string): ReactNode {
  return SPECIMENS[name]?.();
}

export { specimenOf };
