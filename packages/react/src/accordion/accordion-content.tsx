import {
  Accordion as ArkAccordion,
  useAccordionContext,
} from "@ark-ui/react/accordion";
import { use, useRef } from "react";
import type { ReactNode } from "react";

import { FindableContent } from "./findable-content.tsx";
import { OfAccordion } from "./accordion-style.ts";

/** The classes of the content, as the recipe of an accordion gives them. */
interface AccordionContentClasses {
  readonly body: string;
  readonly itemContent: string;
}

/** What AccordionContent takes: the app's content, and the value of its item. */
interface AccordionContentProps {
  readonly children: ReactNode;
  readonly classNames: AccordionContentClasses;
  /** The user cannot open the item, and neither does what the browser finds. */
  readonly disabled: boolean;
  readonly value: string;
}

/** What an item opens. It stays in the page while it is closed. */
function AccordionContent(props: AccordionContentProps): ReactNode {
  const { classNames, disabled, value } = props;
  const { single } = use(OfAccordion);
  const accordion = useAccordionContext();
  const content = useRef<HTMLDivElement>(null);

  function openIt(): void {
    // What is found in an accordion inside this content is told here
    // too, where the item may be open already. A disabled one may be told
    // before it is hidden from the search.
    if (!disabled && !accordion.value.includes(value)) {
      accordion.setValue(single ? [value] : [...accordion.value, value]);
    }
  }

  return (
    <ArkAccordion.ItemContent
      asChild
      className={classNames.itemContent}
      ref={content}
    >
      <FindableContent content={content} findable={!disabled} onFound={openIt}>
        <div className={classNames.body} data-part="body">
          {props.children}
        </div>
      </FindableContent>
    </ArkAccordion.ItemContent>
  );
}

export { AccordionContent };
