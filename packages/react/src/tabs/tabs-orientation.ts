import type { Context } from "react";
import type { TabsOrientation } from "@lynstack/gom-core/tabs";
import { createContext } from "react";

/**
 * The orientation of a Tabs, which each of its parts is styled for:
 * `horizontal` unless its Tabs sets `vertical`.
 */
const OrientationOfTabs: Context<TabsOrientation> =
  createContext<TabsOrientation>("horizontal");

export { OrientationOfTabs };
