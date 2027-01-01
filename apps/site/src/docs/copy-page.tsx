"use client";

import { checkIcon, copyIcon } from "@/chrome/icons.tsx";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { addressOf } from "@/site/site.ts";
import { markdownOf } from "@/docs/markdown-address.ts";
import { useCopy } from "@/code/use-copy.ts";

/** The Markdown at `href`, or a failure when the site does not serve it. */
async function markdownAt(href: string): Promise<string> {
  const answer = await fetch(href);
  if (!answer.ok) {
    throw new Error(`${href} answered ${answer.status}.`);
  }
  const text = await answer.text();
  return text;
}

/**
 * A button of a page of the docs, which copies the page as plain
 * Markdown: what a person hands a coding agent. Of a component it copies
 * the guide, which says where the spec is. The site serves
 * the Markdown of each page as a file, and the button fetches it when it
 * is pressed.
 */
function CopyPage(props: {
  /** The page's file under `docs`, without `.md`: `components/button`. */
  readonly slug: string;
}): ReactNode {
  const { copied, copy } = useCopy("Copied the page as Markdown");
  const href = addressOf(markdownOf(props.slug));
  return (
    <Button
      onClick={() => {
        copy(markdownAt(href));
      }}
      size="xs"
      variant="ghost"
    >
      {copied ? checkIcon() : copyIcon()}
      {copied ? "Copied" : "Copy page as Markdown"}
    </Button>
  );
}

export { CopyPage };
