"use client";

import type { ReactNode, Ref } from "react";
import { useId, useMemo } from "react";
import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import type { TabsOrientation } from "@lynstack/gom-core/tabs";
import { tabsRecipe } from "@lynstack/gom-core/tabs";

import { IdsOfTabs, idsFor } from "./tabs-ids.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { OrientationOfTabs } from "./tabs-orientation.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useGivenIds } from "#src/shared/given-ids.ts";

/** The props of a Tabs: the selected tab, the orientation, and its parts. */
interface TabsProps extends DataAttributes {
  /** The `value` of the selected tab. Tabs is controlled. */
  readonly value: string;
  /**
   * Called with the `value` of the tab the user selects, with a click or
   * with the arrow keys. Set `value` from it.
   */
  readonly onValueChange: (value: string) => void;
  /**
   * The layout of the tabs: `horizontal`, a row above the panel, or
   * `vertical`, a column next to it, for a wide viewport.
   *
   * @default "horizontal"
   */
  readonly orientation?: TabsOrientation | undefined;
  /** A `TabList`, then a `TabPanel` for each of its tabs. */
  readonly children: ReactNode;
  /** Classes for layout only: a width, a margin, or a position in a grid. */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, Tabs generates one. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<div>` that contains the tab list and the panels. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** The set itself, drawn as an element of ours, which takes the app's data attributes under Ark UI's own. */
function rootOf(
  props: TabsProps,
  orientation: TabsOrientation,
  ids: ReturnType<typeof idsFor>,
): ReactNode {
  const { onValueChange } = props;
  const classNames = tabsRecipe({
    classNames: { root: props.className },
    orientation,
  });
  return (
    <ArkTabs.Root
      activationMode="automatic"
      asChild
      className={classNames.root}
      ids={ids}
      loopFocus
      onValueChange={(details: { readonly value: string }) => {
        onValueChange(details.value);
      }}
      orientation={orientation}
      ref={props.ref}
      value={props.value}
    >
      <PartRoot app={dataAttributesOf(props)}>{props.children}</PartRoot>
    </ArkTabs.Root>
  );
}

/**
 * Several views of the same subject in one place, one visible at a
 * time. The user selects a tab with a click, or with the arrow keys,
 * which move through the tabs and select as they move (automatic
 * activation). Every panel stays in the DOM, and all but the selected
 * one are `hidden`.
 */
function Tabs(props: TabsProps): ReactNode {
  const { orientation = "horizontal" } = props;
  const own = useId();
  const parts = useGivenIds();
  const ids = useMemo(
    () => idsFor(parts, own, props.id),
    [parts, own, props.id],
  );
  return (
    <OrientationOfTabs value={orientation}>
      <IdsOfTabs value={parts}>{rootOf(props, orientation, ids)}</IdsOfTabs>
    </OrientationOfTabs>
  );
}

export { Tabs };
export type { TabsProps };
