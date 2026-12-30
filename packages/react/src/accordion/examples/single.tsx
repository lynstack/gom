import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { ReactNode } from "react";

/** One item open at most: opening one closes the other, and the open one can still be closed. */
function AccordionSingle(): ReactNode {
  return (
    <Accordion className="w-full max-w-md" headingLevel={3} single>
      <AccordionItem title="On a phone" value="phone">
        <p className="text-muted-foreground">
          Open the link, then choose Add to Home Screen.
        </p>
      </AccordionItem>
      <AccordionItem title="On a computer" value="computer">
        <p className="text-muted-foreground">
          Open the link, then choose Install in the address bar.
        </p>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionSingle };
