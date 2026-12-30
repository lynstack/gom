import type { ReactNode, Ref } from "react";
import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";

import type { AccordionHeadingLevel } from "./accordion-style.ts";
import { DownIcon } from "#src/shared/down-icon.tsx";

/** The classes of the row, as the recipe of an accordion gives them. */
interface AccordionTriggerClasses {
  readonly detail: string;
  readonly icon: string;
  readonly itemIndicator: string;
  readonly itemTrigger: string;
  readonly title: string;
}

/** What AccordionTrigger takes: what the row says, and the level of its heading. */
interface AccordionTriggerProps {
  readonly classNames: AccordionTriggerClasses;
  readonly detail: ReactNode;
  readonly headingLevel: AccordionHeadingLevel | undefined;
  readonly icon: ReactNode;
  readonly ref: Ref<HTMLButtonElement> | undefined;
  readonly title: ReactNode;
}

/** `children` in a heading of `level`, or alone where there is none. */
function inHeading(
  level: AccordionHeadingLevel | undefined,
  children: ReactNode,
): ReactNode {
  if (level === undefined) {
    return children;
  }
  const Heading = `h${level}` as const;
  return <Heading>{children}</Heading>;
}

/** The row of an item: a button, in a heading where the Accordion has a level for it. */
function AccordionTrigger(props: AccordionTriggerProps): ReactNode {
  const { classNames, detail, headingLevel, icon } = props;
  return inHeading(
    headingLevel,
    <ArkAccordion.ItemTrigger
      className={classNames.itemTrigger}
      ref={props.ref}
    >
      {Boolean(icon) && (
        <span className={classNames.icon} data-part="icon">
          {icon}
        </span>
      )}
      <span className={classNames.title} data-part="title">
        {props.title}
      </span>
      {Boolean(detail) && (
        <span className={classNames.detail} data-part="detail">
          {detail}
        </span>
      )}
      <ArkAccordion.ItemIndicator asChild className={classNames.itemIndicator}>
        <DownIcon />
      </ArkAccordion.ItemIndicator>
    </ArkAccordion.ItemTrigger>,
  );
}

export { AccordionTrigger };
