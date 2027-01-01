import { PAGES, pageOf } from "@/docs/docs.ts";
import type { DocPage } from "@/docs/doc-page.ts";
import { DocView } from "@/docs/doc-view.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isTheme } from "@/theme/themes.ts";
import { metadataOfPage } from "@/docs/doc-metadata.ts";
import { notFound } from "next/navigation";

/** What Next.js hands the page: the theme, and the page of the docs, that the address names. */
interface Props {
  readonly params: Promise<{
    readonly slug: readonly string[];
    readonly theme: string;
  }>;
}

/** A page for each page of the docs that the site draws. */
function generateStaticParams(): { readonly slug: string[] }[] {
  return PAGES.map((page: DocPage) => ({ slug: page.slug.split("/") }));
}

/** A page says what it says first, and is listed at its address in the first theme. */
async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const page = pageOf(slug.join("/"));
  return page === undefined ? {} : metadataOfPage(page.slug);
}

/** One page of the docs, in the theme that the address names. */
async function DocsPage(props: Props): Promise<ReactNode> {
  const { slug, theme } = await props.params;
  const page = pageOf(slug.join("/"));
  if (page === undefined || !isTheme(theme)) {
    notFound();
  }
  return <DocView page={page} theme={theme} />;
}

export default DocsPage;
export { generateMetadata, generateStaticParams };
