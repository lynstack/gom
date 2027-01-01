import { casesOf, componentsWithCases } from "@/cases/cases-on-disk.ts";
import { ComponentCases } from "@/cases/component-cases.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { UNLISTED } from "@/site/metadata.ts";
import { nameOf } from "@/cases/name-of.ts";
import { notFound } from "next/navigation";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** What Next.js hands the page: the theme and the component that the address names. */
interface Props {
  readonly params: Promise<{
    readonly component: string;
    readonly theme: string;
  }>;
}

/** A page for each component that has cases. */
function generateStaticParams(): { component: string }[] {
  return componentsWithCases().map((component: string) => ({ component }));
}

/** The page is for the tests, and for who changes the component: no search engine lists it. */
async function generateMetadata(props: Props): Promise<Metadata> {
  const { component } = await props.params;
  return { ...UNLISTED, title: `Cases of ${nameOf(component)}` };
}

/** Every case of one component, in the page's theme: what a person looks at, and what axe reads at once. */
async function CasesOfComponent(props: Props): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  const { component } = await props.params;
  const shown = casesOf(component);
  if (shown.length === 0) {
    notFound();
  }
  return <ComponentCases component={component} shown={shown} theme={theme} />;
}

export default CasesOfComponent;
export { generateMetadata, generateStaticParams };
