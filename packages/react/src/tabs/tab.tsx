"use client";

import type { ReactNode, Ref } from "react";
import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import { tabsRecipe } from "@lynstack/gom-core/tabs";
import { use } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { IdsOfTabs } from "./tabs-ids.ts";
import { OrientationOfTabs } from "./tabs-orientation.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useGivenId } from "#src/shared/given-ids.ts";

/** The props of a Tab: its value, and its label. */
interface TabProps extends DataAttributes {
  /**
   * The `value` of its Tabs while this tab is selected, and the `value`
   * of its panel.
   */
  readonly value: string;
  /**
   * The label of the tab, optionally with your own icon before the text.
   * It is also the accessible name of the tab's panel.
   */
  readonly children: ReactNode;
  /**
   * Disables the tab, for a view that has no content yet. It cannot be
   * clicked, and the arrow keys skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /**
   * The `id` of the tab. When omitted, the tab generates one. The tab
   * names its panel either way.
   */
  readonly id?: string | undefined;
  /** A ref to the tab, a `<button>`. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** One tab of a TabList, which shows the TabPanel with the same `value`. */
function Tab(props: TabProps): ReactNode {
  const classNames = tabsRecipe({
    classNames: { trigger: props.className },
    orientation: use(OrientationOfTabs),
  });
  useGivenId(use(IdsOfTabs), `tab:${props.value}`, props.id);
  return (
    <ArkTabs.Trigger
      asChild
      className={classNames.trigger}
      disabled={props.disabled}
      ref={props.ref}
      value={props.value}
    >
      <PartRoot app={dataAttributesOf(props)} as="button">
        {props.children}
        <span className={classNames.indicator} data-part="indicator" />
      </PartRoot>
    </ArkTabs.Trigger>
  );
}

export { Tab };
export type { TabProps };
