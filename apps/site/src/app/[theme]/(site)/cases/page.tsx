import type { ReactElement, ReactNode } from "react";
import { addressOfCases, addressOfCasesOf } from "@/docs/docs.ts";
import { casesOf, componentsWithCases } from "@/cases/cases-on-disk.ts";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import Link from "next/link";
import type { Metadata } from "next";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { metadataOf } from "@/site/metadata.ts";
import { nameOf } from "@/cases/name-of.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** What the page says first, and of itself. */
const SAYS =
  "Each component in each of its named states, as the tests drive it: a page for each component, and one for each case alone.";

const metadata: Metadata = metadataOf({
  description: SAYS,
  path: addressOfCases(FIRST_THEME),
  title: "Every case",
});

/** The link to the cases of `component` in `theme`, with how many it has. */
function linkTo(component: string, theme: string): ReactElement {
  return (
    <Link
      className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={addressOfCasesOf(component, theme)}
      prefetch={false}
    >
      <span className="min-w-0 truncate">{nameOf(component)}</span>
      <span className="text-muted-foreground tabular-nums">
        {casesOf(component).length}
        <span className="sr-only"> cases</span>
      </span>
    </Link>
  );
}

/**
 * The way to the cases of each component, in the page's theme, with how
 * many it has. None is drawn here: with every component on it, a page
 * grows heavier with each one that the library gains.
 */
async function CasesPage(props: ThemeParams): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return (
    <main>
      <h1 className="text-4xl/11 font-semibold tracking-tight">Every case</h1>
      <p className="mt-4 max-w-2xl text-lg/8 text-muted-foreground">{SAYS}</p>
      <ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {componentsWithCases().map((component: string) => (
          <li key={component}>{linkTo(component, theme)}</li>
        ))}
      </ul>
    </main>
  );
}

export default CasesPage;
export { metadata };
