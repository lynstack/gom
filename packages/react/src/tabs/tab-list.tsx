"use client";

import type { ReactNode, Ref } from "react";
import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import { tabsRecipe } from "@lynstack/gom-core/tabs";
import { use } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { IdsOfTabs } from "./tabs-ids.ts";
import { NO_STOP } from "#src/shared/no-stop.ts";
import { OrientationOfTabs } from "./tabs-orientation.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useGivenId } from "#src/shared/given-ids.ts";

/** The props of a TabList: its accessible name, and its tabs. */
interface TabListProps extends DataAttributes {
  /** The accessible name of the tab list: what the tabs are views of. */
  readonly label: string;
  /** The `Tab`s of the list. */
  readonly children: ReactNode;
  /** Classes for layout only. */
  readonly className?: string | undefined;
  /** The `id` of the tab list. When omitted, it generates one. */
  readonly id?: string | undefined;
  /** A ref to the tab list, a `<div>` that contains the tabs. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** The tab list of a Tabs, a row or a column. It is one stop in the tab order, and the arrow keys move among its tabs. */
function TabList(props: TabListProps): ReactNode {
  const classNames = tabsRecipe({
    classNames: { list: props.className },
    orientation: use(OrientationOfTabs),
  });
  useGivenId(use(IdsOfTabs), "list", props.id);
  return (
    <ArkTabs.List
      aria-label={props.label}
      asChild
      className={classNames.list}
      ref={props.ref}
      // Firefox stops Tab at what scrolls, before what it holds: the row
      // is no stop of its own.
      tabIndex={NO_STOP}
    >
      <PartRoot app={dataAttributesOf(props)}>{props.children}</PartRoot>
    </ArkTabs.List>
  );
}

export { TabList };
export type { TabListProps };
