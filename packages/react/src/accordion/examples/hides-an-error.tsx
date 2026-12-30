import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { ReactNode } from "react";

/** What not to do: the user must know this before they go on, and it is behind a click. */
function AccordionHidesAnError(): ReactNode {
  return (
    <Accordion className="w-full max-w-md">
      <AccordionItem title="Important" value="important">
        <p>The payment failed. Your recordings are deleted tomorrow.</p>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionHidesAnError };
