"use client";

import type { BannerLayout, BannerVariant } from "@lynstack/gom-react/banner";
import { Banner } from "@lynstack/gom-react/banner";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a banner that its playground sets. */
type Shown = Readonly<{
  children: string;
  layout: BannerLayout;
  title: string;
  variant: BannerVariant;
}>;

const OPENS: Shown = {
  children: "You have used 9 of 10 GB.",
  layout: "box",
  title: "Storage is almost full",
  variant: "warning",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { children, layout, title, variant } = props.shown;
  return (
    <Banner
      className="w-full max-w-md"
      layout={layout}
      title={title === "" ? undefined : title}
      variant={variant}
    >
      {children}
    </Banner>
  );
}

/** The playground of Banner. */
function BannerPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="Banner"
    />
  );
}

export { BannerPlayground };
