import type { ReactElement, ReactNode } from "react";
import { Figure } from "@/foundations/figure.tsx";

/** A sentence in Vietnamese, whose letters stack a tone mark on a vowel's own mark. */
const SENTENCE = "Ấm trà gốm này được nặn bằng tay";

/** One step of the scale: what it is for, its measures in words, and the classes that set a sample in them. */
interface Step {
  readonly measures: string;
  readonly name: string;
  readonly sample: string;
}

/** The scale, from the largest text to the smallest, as the page states it. */
const STEPS: readonly Step[] = [
  {
    measures: "20 / 28 px · 600",
    name: "Status screen title",
    sample: "text-xl/7 font-semibold",
  },
  {
    measures: "18 / 28 px · 600",
    name: "Dialog and sheet title",
    sample: "text-lg/7 font-semibold",
  },
  {
    measures: "16 / 24 px · 500",
    name: "Control, lg",
    sample: "text-base/6 font-medium",
  },
  {
    measures: "14 / 20 px · 500",
    name: "Control and label",
    sample: "text-sm/5 font-medium",
  },
  {
    measures: "14 / 20 px · 400",
    name: "Description",
    sample: "text-sm/5 text-muted-foreground",
  },
  {
    measures: "14 / 24 px · 400",
    name: "Field text",
    sample: "text-sm/6",
  },
  {
    measures: "12 / 18 px · 500",
    name: "Badge and tooltip",
    sample: "text-xs/4.5 font-medium",
  },
];

/** One step of the scale: what it is for and its measures, beside the sentence set in them. */
function stepOf(step: Step): ReactElement {
  return (
    <li
      className="grid gap-x-6 gap-y-1 border-border py-3.5 not-first:border-t sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline"
      key={step.name}
    >
      <p className="text-xs/5">
        <span className="block font-medium">{step.name}</span>
        <span className="font-mono text-muted-foreground">{step.measures}</span>
      </p>
      <p className={step.sample} lang="vi">
        {SENTENCE}
      </p>
    </li>
  );
}

/** The scale of the text of the components, each step set in the real typeface, in Vietnamese. */
function TypeScale(): ReactNode {
  return (
    <Figure
      caption="Each step as size / line height · weight, set in Vietnamese with stacked tone marks."
      name="type-scale"
    >
      <ul className="rounded-xl border border-border bg-card px-4">
        {STEPS.map((step: Step) => stepOf(step))}
      </ul>
    </Figure>
  );
}

export { TypeScale };
