import type { ReactElement, ReactNode } from "react";
import { Card } from "@lynstack/gom-react/card";
import { CodeBlock } from "@/code/code-block.tsx";
import { ProfileForm } from "@/home/sample-form.tsx";
import path from "node:path";
import { readFileSync } from "node:fs";

/** The file of the form that the page runs, from where the site is built: the code that the page shows is this file. */
const SAMPLE = path.join(process.cwd(), "src/home/sample-form.tsx");

/** What the sample does that its code does not have to write. */
const GIVEN: readonly { readonly name: string; readonly says: string }[] = [
  {
    name: "Labelled",
    says: "The label, the description and the error are wired to the input for screen readers.",
  },
  {
    name: "Validated",
    says: "An error sets aria-invalid and is announced with the field.",
  },
  {
    name: "Themed",
    says: "No class to write and no dark: variant. The tokens carry both color schemes.",
  },
];

/** One thing that the sample is given, under its name. */
function givenOf(given: (typeof GIVEN)[number]): ReactElement {
  return (
    <div
      className="border-border py-4 max-sm:not-first:border-t lg:not-first:border-t"
      key={given.name}
    >
      <dt className="text-sm font-semibold">{given.name}</dt>
      <dd className="mt-1 text-sm/6 text-muted-foreground">{given.says}</dd>
    </div>
  );
}

/** The form itself, running on the ground of an example. */
function running(): ReactNode {
  return (
    <div className="flex flex-1 flex-col justify-center rounded-2xl border border-border bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] p-6 sm:p-8">
      <Card>
        <ProfileForm />
      </Card>
    </div>
  );
}

/**
 * A short form as an app writes it, beside the same file running: the
 * code on the page is read from the module that the page renders, so
 * the two cannot differ.
 */
function HomeSample(): ReactNode {
  return (
    <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <CodeBlock code={readFileSync(SAMPLE, "utf8")} language="tsx" />
      <div className="flex flex-col gap-5">
        {running()}
        <dl className="grid gap-x-5 rounded-2xl border border-border bg-card px-5 sm:grid-cols-3 lg:grid-cols-1">
          {GIVEN.map((given: (typeof GIVEN)[number]) => givenOf(given))}
        </dl>
      </div>
    </div>
  );
}

export { HomeSample };
