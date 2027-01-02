"use client";

import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { AccordionVariant } from "@lynstack/gom-react/accordion";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of an accordion that its playground sets. */
type Shown = Readonly<{
  single: boolean;
  variant: AccordionVariant;
}>;

const OPENS: Shown = {
  single: false,
  variant: "card",
};

/** Questions, each over its answer. */
function items(): ReactNode {
  return (
    <>
      <AccordionItem title="Does the reader need an account?" value="account">
        <p className="text-muted-foreground">
          No. Anyone with the link can open it.
        </p>
      </AccordionItem>
      <AccordionItem title="How long is a recording kept?" value="kept">
        <p className="text-muted-foreground">
          You choose, from one hour to thirty days.
        </p>
      </AccordionItem>
      <AccordionItem title="Can I take a link back?" value="taken-back">
        <p className="text-muted-foreground">
          Yes. The link stops working at once.
        </p>
      </AccordionItem>
    </>
  );
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { single, variant } = props.shown;
  return (
    <Accordion
      className="w-full max-w-md"
      defaultValue={["account"]}
      single={single}
      variant={variant}
    >
      {items()}
    </Accordion>
  );
}

/** The playground of Accordion. */
function AccordionPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['defaultValue={["account"]}']}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Accordion"
    />
  );
}

export { AccordionPlayground };
