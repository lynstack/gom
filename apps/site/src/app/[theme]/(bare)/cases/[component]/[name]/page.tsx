import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { DrawnAlone } from "@/cases/drawn-alone.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { UNLISTED } from "@/site/metadata.ts";
import { casesOnDisk } from "@/cases/cases-on-disk.ts";

/** What Next.js hands the page: the case that the address names. */
interface Props {
  readonly params: Promise<CaseAddress>;
}

/** A page for each case that a file names. */
function generateStaticParams(): CaseAddress[] {
  return [...casesOnDisk()];
}

/** The page of a case is for the tests, and for a look at one case: no search engine lists it. */
async function generateMetadata(props: Props): Promise<Metadata> {
  const { component, name } = await props.params;
  return { ...UNLISTED, title: `${component}/${name}` };
}

/**
 * One case alone on the page, with nothing of the site around it: what a
 * browser test drives and a screenshot shows. As tall as the screen, as a
 * page of an app is: what covers the screen, a dialog or a sheet, then
 * stands over the page and not beside it.
 */
async function CasePage(props: Props): Promise<ReactNode> {
  const { component, name } = await props.params;
  return (
    <main className="min-h-dvh p-6" data-case={`${component}/${name}`}>
      {/* A page has a heading, which a screen reader starts from: here it
          is drawn for no eye. */}
      <h1 className="sr-only">
        {component}/{name}
      </h1>
      <DrawnAlone component={component} name={name} />
    </main>
  );
}

export default CasePage;
export { generateMetadata, generateStaticParams };
