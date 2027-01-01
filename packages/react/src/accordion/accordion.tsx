"use client";

import type { ReactNode, Ref } from "react";
import { useId, useMemo } from "react";
import type { AccordionVariant } from "@lynstack/gom-core/accordion";
import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { accordionRecipe } from "@lynstack/gom-core/accordion";

import { IdsOfAccordion, OfAccordion } from "./accordion-style.ts";
import type { AccordionHeadingLevel } from "./accordion-style.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { GivenIds } from "#src/shared/given-ids.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useGivenIds } from "#src/shared/given-ids.ts";

/** The props of an Accordion: how it looks, which of its items are open, and the items. */
interface AccordionProps extends DataAttributes {
  /** The `AccordionItem`s, and the `AccordionSwitch`es among them. */
  readonly children: ReactNode;
  /**
   * What surrounds the rows: `plain`, a line above and below each, for
   * questions in a page, or `card`, a card around them all, for rows of
   * settings.
   *
   * @default "plain"
   */
  readonly variant?: AccordionVariant | undefined;
  /**
   * Keeps one item open at most: opening one closes the other. The user
   * can still close the open one.
   *
   * @default false
   */
  readonly single?: boolean | undefined;
  /**
   * The level of the heading that each title is, 2 to 6: one under the
   * heading above the accordion, so that a screen reader lists the titles
   * among the headings of the page. Without it a title is a button alone.
   */
  readonly headingLevel?: AccordionHeadingLevel | undefined;
  /**
   * The `value` of each open item, when your app controls them. Without
   * it, the accordion keeps its own.
   */
  readonly value?: readonly string[] | undefined;
  /**
   * Called with the `value` of each item that is open, when the user
   * opens or closes one. With `value`, set it from this.
   */
  readonly onValueChange?: ((value: readonly string[]) => void) | undefined;
  /**
   * The `value` of each item that is open at first, when your app does
   * not control them.
   *
   * @default []
   */
  readonly defaultValue?: readonly string[] | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, the accordion generates one. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<div>` that contains the items. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The ids of the parts as Ark UI asks for them: the button's is the
 * app's where an item gave one, by which the arrow keys find it.
 */
function idsFor(
  ids: GivenIds,
  own: string,
  root: string | undefined,
): {
  readonly itemTrigger: (value: string) => string;
  readonly root: string | undefined;
} {
  return {
    itemTrigger: (value: string) =>
      ids.idOf(value) ?? `${own}-trigger-${value}`,
    root,
  };
}

/** A copy of `values` that Ark UI may write to, or nothing where the app gives none. */
function copyOf(values: readonly string[] | undefined): string[] | undefined {
  return values === undefined ? undefined : [...values];
}

/** The accordion itself, drawn as an element of ours, which takes the app's data attributes under Ark UI's own. */
function rootOf(
  props: AccordionProps,
  ids: ReturnType<typeof idsFor>,
): ReactNode {
  const { onValueChange, single = false, variant } = props;
  const classNames = accordionRecipe({
    classNames: { root: props.className },
    variant,
  });
  return (
    <ArkAccordion.Root
      asChild
      className={classNames.root}
      collapsible
      defaultValue={copyOf(props.defaultValue)}
      ids={ids}
      multiple={!single}
      onValueChange={(details: { readonly value: readonly string[] }) => {
        onValueChange?.(details.value);
      }}
      ref={props.ref}
      value={copyOf(props.value)}
    >
      <PartRoot app={dataAttributesOf(props)}>{props.children}</PartRoot>
    </ArkAccordion.Root>
  );
}

/**
 * Rows that open and close what is under them, for content that not
 * every user needs: common questions, groups of settings. What is closed
 * stays in the DOM, and the browser's find in page opens it.
 */
function Accordion(props: AccordionProps): ReactNode {
  const { headingLevel, single = false, variant = "plain" } = props;
  const own = useId();
  const parts = useGivenIds();
  const ids = useMemo(
    () => idsFor(parts, own, props.id),
    [parts, own, props.id],
  );
  const said = useMemo(
    () => ({ headingLevel, single, variant }),
    [headingLevel, single, variant],
  );
  return (
    <OfAccordion value={said}>
      <IdsOfAccordion value={parts}>{rootOf(props, ids)}</IdsOfAccordion>
    </OfAccordion>
  );
}

export { Accordion };
export type { AccordionProps };
