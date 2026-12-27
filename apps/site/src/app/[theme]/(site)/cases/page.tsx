import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { ComponentCases } from "@/cases/component-cases.tsx";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { addressOfCases } from "@/docs/docs.ts";
import { casesOnDisk } from "@/cases/cases-on-disk.ts";
import { metadataOf } from "@/site/metadata.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** What the page says first, and of itself. */
const SAYS =
  "Each component in each of its named states, as the tests drive it. A case opens alone on a page of its own.";

const metadata: Metadata = metadataOf({
  description: SAYS,
  path: addressOfCases(FIRST_THEME),
  title: "Every case",
});

/** Every case of every component, in the page's theme: what a person looks at, and what axe reads at once. */
async function CasesPage(props: ThemeParams): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  const cases = casesOnDisk();
  const components = [
    ...new Set(cases.map((one: CaseAddress) => one.component)),
  ];
  return (
    <main>
      <h1 className="text-4xl/11 font-semibold tracking-tight">Every case</h1>
      <p className="mt-4 max-w-2xl text-lg/8 text-muted-foreground">{SAYS}</p>
      {components.map((component: string) => (
        <ComponentCases
          component={component}
          key={component}
          shown={cases.filter(
            (one: CaseAddress) => one.component === component,
          )}
          theme={theme}
        />
      ))}
    </main>
  );
}

export default CasesPage;
export { metadata };
