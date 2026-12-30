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

/** The props of a TabPanel: the tab that shows it, and its content. */
interface TabPanelProps extends DataAttributes {
  /** The `value` of the tab that shows it. */
  readonly value: string;
  /** The content of the panel: your own. It stays mounted while the panel is hidden. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /**
   * The `id` of the panel. When omitted, the panel generates one. The
   * `aria-controls` of its tab points at the panel either way.
   */
  readonly id?: string | undefined;
  /** A ref to the panel, a `<div>`, which stays in the DOM while it is hidden. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The content that one tab of a Tabs shows. Its accessible name is that
 * tab. A panel that contains no focusable element is focusable itself,
 * so that the keyboard reaches it.
 */
function TabPanel(props: TabPanelProps): ReactNode {
  const classNames = tabsRecipe({
    classNames: { content: props.className },
    orientation: use(OrientationOfTabs),
  });
  useGivenId(use(IdsOfTabs), `panel:${props.value}`, props.id);
  return (
    <ArkTabs.Content
      asChild
      className={classNames.content}
      ref={props.ref}
      value={props.value}
    >
      <PartRoot app={dataAttributesOf(props)}>{props.children}</PartRoot>
    </ArkTabs.Content>
  );
}

export { TabPanel };
export type { TabPanelProps };
