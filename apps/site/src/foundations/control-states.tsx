import { Button, buttonRecipe } from "@lynstack/gom-react/button";
import type { ReactElement, ReactNode } from "react";
import { TextField, textFieldRecipe } from "@lynstack/gom-react/text-field";
import { Figure } from "@/foundations/figure.tsx";
import type { Forced } from "@/foundations/forced-states.ts";
import { forcedStates } from "@/foundations/forced-states.ts";

/** One state of a control in the picture: its name, the state that is forced on it, and the control. */
interface Shown {
  readonly control: ReactNode;
  readonly forced?: Forced;
  readonly name: string;
}

/** A button in each of its states, in the order the page lists them. */
const BUTTONS: readonly Shown[] = [
  { control: <Button variant="primary">Save</Button>, name: "Rest" },
  {
    control: <Button variant="primary">Save</Button>,
    forced: "hover",
    name: "Hover",
  },
  {
    control: <Button variant="primary">Save</Button>,
    forced: "focus",
    name: "Focus",
  },
  {
    control: <Button variant="primary">Save</Button>,
    forced: "pressed",
    name: "Pressed",
  },
  {
    control: (
      <Button busy variant="primary">
        Saving…
      </Button>
    ),
    name: "Loading",
  },
  {
    control: (
      <Button disabled variant="primary">
        Save
      </Button>
    ),
    name: "Disabled",
  },
];

/** A text field in each state that a button does not have, or shows otherwise. */
const FIELDS: readonly Shown[] = [
  {
    control: <TextField defaultValue="Sam’s voice" label="Rest" />,
    name: "Rest",
  },
  {
    control: <TextField defaultValue="Sam’s voice" label="Focus" />,
    forced: "focus",
    name: "Focus",
  },
  {
    control: (
      <TextField defaultValue="" error="Enter a name." label="Invalid" />
    ),
    name: "Invalid",
  },
  {
    control: <TextField defaultValue="Sam’s voice" disabled label="Disabled" />,
    name: "Disabled",
  },
];

/** A button in one state, standing still, over the name of the state. */
function buttonIn(shown: Shown): ReactElement {
  return (
    <li
      className="grid justify-items-center gap-3"
      data-state={shown.name}
      key={shown.name}
    >
      <span data-shown={shown.forced} inert>
        {shown.control}
      </span>
      <span className="font-mono text-xs text-muted-foreground">
        {shown.name}
      </span>
    </li>
  );
}

/** A text field in one state, standing still: its label is the name of the state. */
function fieldIn(shown: Shown): ReactElement {
  return (
    <li
      data-shown={shown.forced}
      data-state={shown.name}
      inert
      key={shown.name}
    >
      {shown.control}
    </li>
  );
}

/**
 * One control in each of its states, side by side: a button and a text
 * field, each the real component with the classes of its recipe. A
 * state that only a pointer or the keyboard brings about, hover, focus,
 * pressed, is drawn by rules that Tailwind writes from the recipe when
 * the site is built (`forcedStates`). Each control stands still: it
 * answers nothing, and the focus passes over it.
 */
async function ControlStates(): Promise<ReactNode> {
  const rules = await forcedStates([
    buttonRecipe({ variant: "primary" }),
    ...Object.values(textFieldRecipe()),
  ]);
  return (
    <Figure
      caption="The real components, each standing still in one state. Hover, focus and pressed are drawn from the recipe’s own classes."
      className="grid gap-8"
      name="control-states"
    >
      <style>{rules}</style>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-5">
        {BUTTONS.map((shown: Shown) => buttonIn(shown))}
      </ul>
      <ul className="grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {FIELDS.map((shown: Shown) => fieldIn(shown))}
      </ul>
    </Figure>
  );
}

export { ControlStates };
