"use client";

import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a breadcrumb that its playground sets. */
type Shown = Readonly<{
  currentLabel: string;
  label: string;
  moreLabel: string;
}>;

const OPENS: Shown = {
  currentLabel: "Hand-painted rice bowl",
  label: "Breadcrumb of the product",
  moreLabel: "More pages",
};

const ITEMS = [
  { href: "#shop", label: "Shop" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#ceramics", label: "Ceramics" },
  { href: "#bowls", label: "Bowls and plates" },
];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { currentLabel, label, moreLabel } = props.shown;
  return (
    <Breadcrumb
      className="w-full max-w-sm"
      currentLabel={wordsOf(currentLabel)}
      items={ITEMS}
      label={label}
      moreLabel={moreLabel}
    />
  );
}

/** The playground of Breadcrumb. */
function BreadcrumbPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["items={items}"]}
      opens={OPENS}
      preview={preview}
      tag="Breadcrumb"
    />
  );
}

export { BreadcrumbPlayground };
