import type { ReactElement, ReactNode } from "react";
import { Figure } from "@/foundations/figure.tsx";

/** The three weights that the library loads, each by its number and the class that sets it. */
const WEIGHTS = [
  { name: "400", sample: "font-normal" },
  { name: "500", sample: "font-medium" },
  { name: "600", sample: "font-semibold" },
] as const;

/** One weight of the typeface: large letters, among them those that stack two marks, over its number. */
function weightOf(weight: (typeof WEIGHTS)[number]): ReactElement {
  return (
    <div key={weight.name}>
      <p
        className={`text-4xl/14 tracking-tight sm:text-5xl/16 ${weight.sample}`}
        lang="vi"
      >
        Aa Ấễ
      </p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">
        {weight.name}
      </p>
    </div>
  );
}

/** The typeface in each weight that the library loads, with letters that stack two marks. */
function TypeSpecimen(): ReactNode {
  return (
    <Figure
      caption="Be Vietnam Pro in the three weights the library uses. The letters Ấ and ễ stack a tone mark on the vowel’s own mark."
      className="grid grid-cols-3 gap-4 text-center"
      name="type-specimen"
    >
      {WEIGHTS.map((weight: (typeof WEIGHTS)[number]) => weightOf(weight))}
    </Figure>
  );
}

export { TypeSpecimen };
