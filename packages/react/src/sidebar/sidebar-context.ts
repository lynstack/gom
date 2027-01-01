import type { Context } from "react";
import { createContext } from "react";

/** What a Sidebar says of itself to what stands in it. */
interface SidebarOfPart {
  /** What the button that collapses the sidebar says and does, or nothing where it has none. */
  readonly collapse: SidebarCollapse | undefined;
  /** Whether it shows its icons alone. */
  readonly collapsed: boolean;
  /** Called when the user has followed a link: it closes what floats over the page to offer it. */
  readonly onFollowed: () => void;
  /** Whether it is in a sheet, and not beside the page. */
  readonly sheet: boolean;
}

/** The button that collapses a sidebar and expands it again: what it says now, and what it does. */
interface SidebarCollapse {
  readonly label: string;
  readonly handlePress: () => void;
}

function stays(): void {
  // Beside the page, nothing closes when a link is followed.
}

/** What the Sidebar that a part is in says of itself. */
const OfSidebar: Context<SidebarOfPart> = createContext<SidebarOfPart>({
  collapse: undefined,
  collapsed: false,
  onFollowed: stays,
  sheet: false,
});

/** Whether a row stands in a list, whose items it is then one of. */
const InList: Context<boolean> = createContext(false);

/** Whether a row stands under another one, in a SidebarSubmenu. */
const InSubmenu: Context<boolean> = createContext(false);

export { InList, InSubmenu, OfSidebar, stays };
export type { SidebarCollapse, SidebarOfPart };
