import { Button } from "@lynstack/gom-react/button";
import type { DialogWords } from "@/specimens/specimen-dialog.tsx";
import { LIST_STILLS } from "@/specimens/list-stills.tsx";
import type { MenuLine } from "@/specimens/specimen-menu-list.tsx";
import type { ReactNode } from "react";
import { ReadingSwitches } from "@/specimens/reading-switches.tsx";
import type { SheetWords } from "@/specimens/specimen-sheet.tsx";
import { SpecimenDialog } from "@/specimens/specimen-dialog.tsx";
import { SpecimenMenuList } from "@/specimens/specimen-menu-list.tsx";
import { SpecimenPopover } from "@/specimens/specimen-popover.tsx";
import { SpecimenSheet } from "@/specimens/specimen-sheet.tsx";
import { SpecimenToast } from "@/specimens/specimen-toast.tsx";
import { SpecimenTooltip } from "@/specimens/specimen-tooltip.tsx";

/** How tall the frame of a dialog, and of a sheet, is on the card of a rule. */
const FRAME = "h-60";
const TALL = "h-80";

const NAMED: DialogWords = {
  description: "Lan’s voice and everything read in it will be deleted forever.",
  main: "Delete forever",
  quiet: "Cancel",
  title: "Delete this voice?",
  variant: "destructive",
};

const VAGUE: DialogWords = {
  description: "Lan’s voice and everything read in it will be deleted forever.",
  main: "OK",
  quiet: "Cancel",
  title: "Are you sure?",
  variant: "primary",
};

const SHORT: SheetWords = {
  action: "Add a new voice",
  holds: "choices",
  lines: ["Lan’s voice", "Southern voice", "News voice"],
  title: "Choose a voice",
};

const LONG: SheetWords = {
  action: "Save the voice",
  holds: "fields",
  lines: ["Voice name", "Language", "Reads as", "Owner"],
  title: "Set up a voice",
};

const THINGS_TO_DO: readonly MenuLine[] = [
  { says: "Rename" },
  { says: "Duplicate" },
  {},
  { says: "Delete the voice", variant: "destructive" },
];

/** A few controls that apply at once, as a popover should hold. */
function controls(): ReactNode {
  return (
    <SpecimenPopover
      words={{ button: "Reading", title: "Reading", variant: "outline" }}
    >
      <ReadingSwitches />
    </SpecimenPopover>
  );
}

/** A question that must be answered, as a popover should not ask. */
function question(): ReactNode {
  return (
    <SpecimenPopover
      words={{
        button: "Delete the voice",
        description:
          "Lan’s voice and everything read in it will be deleted forever.",
        title: "Delete this voice?",
        variant: "destructive",
      }}
    >
      <div className="flex justify-end gap-2">
        <Button>Cancel</Button>
        <Button variant="destructive">Delete forever</Button>
      </div>
    </SpecimenPopover>
  );
}

/**
 * The examples that float, each drawn standing still as its example
 * shows it once open, by the example's address. The card of a rule draws
 * these, so that the rule is seen without a press.
 */
const STILLS: Readonly<Record<string, () => ReactNode>> = {
  ...LIST_STILLS,
  "dialog/question": () => <SpecimenDialog frame={FRAME} words={NAMED} />,
  "dialog/vague-actions": () => <SpecimenDialog frame={FRAME} words={VAGUE} />,
  "menu/actions": () => <SpecimenMenuList lines={THINGS_TO_DO} />,
  "menu/one-item": () => <SpecimenMenuList lines={[{ says: "Rename" }]} />,
  "popover/controls": controls,
  "popover/must-answer": question,
  "sheet/list": () => <SpecimenSheet frame={TALL} words={SHORT} />,
  "sheet/long-form": () => <SpecimenSheet frame={TALL} words={LONG} />,
  "toast/must-read": () => (
    <SpecimenToast
      words={{
        description: "Use 40 characters or fewer.",
        title: "The name is too long",
        variant: "destructive",
      }}
    />
  ),
  "toast/saved": () => (
    <SpecimenToast words={{ title: "Changes saved", variant: "success" }} />
  ),
  "tooltip/description": () => (
    <SpecimenTooltip
      words={{
        content: "Everyone with the link can read it",
        control: "Publish",
        variant: "primary",
      }}
    />
  ),
  "tooltip/must-read": () => (
    <SpecimenTooltip
      words={{
        content: "This cannot be undone",
        control: "Delete the voice",
        variant: "destructive",
      }}
    />
  ),
};

/** The example at `address` standing still, or nothing when it is drawn live. */
function stillOf(address: string): ReactNode {
  return STILLS[address]?.();
}

export { stillOf };
