import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { ReadingSwitches } from "@/specimens/reading-switches.tsx";
import { SpecimenPopover } from "@/specimens/specimen-popover.tsx";

/** A few controls that apply at once, as a popover or a panel should hold. */
function controls(description?: string): ReactNode {
  return (
    <SpecimenPopover
      words={{
        button: "Reading",
        title: "Reading",
        variant: "outline",
        ...(description === undefined ? {} : { description }),
      }}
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

/** A list of actions, as a panel should not hold. */
function actions(): ReactNode {
  return (
    <SpecimenPopover
      words={{ button: "More", title: "The voice", variant: "outline" }}
    >
      <Button variant="ghost">Rename</Button>
      <Button variant="ghost">Duplicate</Button>
      <Button variant="ghost">Delete</Button>
    </SpecimenPopover>
  );
}

/** The examples of a popover, and of a panel as a wide screen shows it, each standing still once open, by the example's address. */
const POPOVER_STILLS: Readonly<Record<string, () => ReactNode>> = {
  "panel/actions": actions,
  "panel/reading": (): ReactNode =>
    controls("They apply from the next sentence."),
  "popover/controls": (): ReactNode => controls(),
  "popover/must-answer": question,
};

export { POPOVER_STILLS };
