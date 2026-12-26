/**
 * What your app imports as `@lynstack/gom-react/tabs`: Tabs and its
 * parts, client components, and its recipe, which a Server Component can
 * call too. This module has no `"use client"`, which would make the
 * recipe client-only.
 */
export { Tabs } from "./tabs.tsx";
export type { TabsProps } from "./tabs.tsx";
export { TabList } from "./tab-list.tsx";
export type { TabListProps } from "./tab-list.tsx";
export { Tab } from "./tab.tsx";
export type { TabProps } from "./tab.tsx";
export { TabPanel } from "./tab-panel.tsx";
export type { TabPanelProps } from "./tab-panel.tsx";
export { tabsRecipe } from "@lynstack/gom-core/tabs";
export type { TabsOrientation } from "@lynstack/gom-core/tabs";
