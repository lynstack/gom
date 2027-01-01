"use client";

import type { ReactNode, Ref } from "react";
import type { AccordionItemVariant } from "@lynstack/gom-core/accordion";
import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { accordionRecipe } from "@lynstack/gom-core/accordion";
import { use } from "react";

import { IdsOfAccordion, OfAccordion } from "./accordion-style.ts";
import { AccordionContent } from "./accordion-content.tsx";
import { AccordionTrigger } from "./accordion-trigger.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useGivenId } from "#src/shared/given-ids.ts";

/** The props of an AccordionItem: its name among the items, its row, and what the row opens. */
interface AccordionItemProps extends DataAttributes {
  /** Its name among the items, which `value` of the Accordion holds while it is open. */
  readonly value: string;
  /** The title: the text of the row, and the accessible name of what it opens. */
  readonly title: ReactNode;
  /** Your own icon before the title, 16 px. Hide it from screen readers. */
  readonly icon?: ReactNode | undefined;
  /**
   * The state of what is inside, in a few words, at the end of the row:
   * "7 days left". It is cut with an ellipsis where it does not fit.
   */
  readonly detail?: ReactNode | undefined;
  /**
   * What the item is for: `destructive` marks what deletes, or cannot be
   * undone. Its icon and its title are in the color `destructive`.
   *
   * @default "neutral"
   */
  readonly variant?: AccordionItemVariant | undefined;
  /**
   * Disables the row, for content that is not available yet: it cannot be
   * clicked or focused, the arrow keys skip it, and the browser's find in
   * page does not open it. An item that is open stays open. Say why in
   * `detail`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** What the row opens: your own content. It stays in the DOM while it is closed. */
  readonly children: ReactNode;
  /** Classes for layout only, on the element that holds the row and its content. */
  readonly className?: string | undefined;
  /** The `id` of the button. When omitted, the item generates one. */
  readonly id?: string | undefined;
  /** A ref to the button, the whole row: use it to move focus to the item. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** One row of an Accordion, a button that opens and closes the content under it. */
function AccordionItem(props: AccordionItemProps): ReactNode {
  const { detail, disabled = false, value } = props;
  const { headingLevel, variant } = use(OfAccordion);
  const classNames = accordionRecipe({
    classNames: { item: props.className },
    detailed: Boolean(detail),
    itemVariant: props.variant,
    variant,
  });
  useGivenId(use(IdsOfAccordion), value, props.id);
  return (
    <ArkAccordion.Item
      asChild
      className={classNames.item}
      disabled={disabled}
      value={value}
    >
      <PartRoot app={dataAttributesOf(props)}>
        <AccordionTrigger
          classNames={classNames}
          detail={detail}
          headingLevel={headingLevel}
          icon={props.icon}
          ref={props.ref}
          title={props.title}
        />
        <AccordionContent
          classNames={classNames}
          disabled={disabled}
          value={value}
        >
          {props.children}
        </AccordionContent>
      </PartRoot>
    </ArkAccordion.Item>
  );
}

export { AccordionItem };
export type { AccordionItemProps };
