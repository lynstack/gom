import { leadOf, titleOf } from "@/docs/doc-source.ts";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import type { Metadata } from "next";
import { addressOfPage } from "@/docs/docs.ts";
import { markdownOf } from "@/docs/markdown-address.ts";
import { metadataOf } from "@/site/metadata.ts";

/** What the page of the docs `slug` says of itself: what it says first, its address in the first theme, and where its Markdown is. */
function metadataOfPage(slug: string): Metadata {
  return metadataOf({
    description: leadOf(slug),
    markdown: markdownOf(slug),
    path: addressOfPage(slug, FIRST_THEME),
    title: titleOf(slug),
  });
}

export { metadataOfPage };
