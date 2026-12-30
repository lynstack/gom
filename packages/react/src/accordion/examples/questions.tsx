import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { ReactNode } from "react";

/** Common questions: each title is a heading of level 3, under the page's own of level 2. */
function AccordionQuestions(): ReactNode {
  return (
    <Accordion
      className="w-full max-w-md"
      defaultValue={["account"]}
      headingLevel={3}
    >
      <AccordionItem title="Does the reader need an account?" value="account">
        <p className="text-muted-foreground">
          No. Anyone with the link can open it, on a phone or on a computer.
        </p>
      </AccordionItem>
      <AccordionItem title="How long is a recording kept?" value="kept">
        <p className="text-muted-foreground">
          You choose, from one hour to thirty days.
        </p>
      </AccordionItem>
      <AccordionItem title="Can I take a link back?" value="taken-back">
        <p className="text-muted-foreground">
          Yes, at any time. The link stops working at once.
        </p>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionQuestions };
