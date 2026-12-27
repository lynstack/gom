import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { CaseFrame } from "@/cases/case-frame.tsx";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { pageOf } from "@/docs/docs.ts";
import { titleOf } from "@/docs/doc-source.ts";

/**
 * The name of the component `component`, `icon-button`, as its page of
 * the docs titles it, `IconButton`, or as its folder names it when it
 * has no page.
 */
function nameOf(component: string): string {
  const slug = `components/${component}`;
  return pageOf(slug) === undefined ? component : titleOf(slug);
}

/** The cases of one component, under its name. */
function ComponentCases(props: {
  readonly component: string;
  readonly shown: readonly CaseAddress[];
  readonly theme: Theme;
}): ReactNode {
  const heading = `component-${props.component}`;
  return (
    <section aria-labelledby={heading}>
      <h2 className="mt-12 mb-4 text-xl/8 font-semibold" id={heading}>
        {nameOf(props.component)}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {props.shown.map((one: CaseAddress) => (
          <CaseFrame key={one.name} shown={one} theme={props.theme} />
        ))}
      </div>
    </section>
  );
}

export { ComponentCases };
