import { use, useState } from "react";

import { OfSidebar } from "./sidebar-context.ts";

/** What a SidebarSubmenu is asked to be, by the app. */
interface SubmenuAsked {
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly open?: boolean | undefined;
}

/** Where the pages of a submenu are, and what a press on its row does. */
interface SubmenuState {
  /** Whether the sidebar shows its icons alone, so that the pages have no place under their row. */
  readonly collapsed: boolean;
  /** Whether the pages float beside the row. */
  readonly floating: boolean;
  /** Opens or closes the pages, where they are. */
  readonly handlePress: () => void;
  /** Whether the pages are open under the row. */
  readonly open: boolean;
  readonly setFloating: (floating: boolean) => void;
}

/**
 * The state of a submenu: open in place, which the app may control, and
 * apart from it, open beside the row of a collapsed sidebar.
 */
function useSubmenu(asked: SubmenuAsked): SubmenuState {
  const { defaultOpen = false, onOpenChange } = asked;
  const { collapsed } = use(OfSidebar);
  const [own, setOwn] = useState(defaultOpen);
  const [floating, setFloating] = useState(false);
  const open = asked.open ?? own;

  if (floating && !collapsed) {
    // Expanded while they floated, by the app: the pages float no more,
    // nor when the sidebar is collapsed again.
    setFloating(false);
  }

  function handlePress(): void {
    if (collapsed) {
      setFloating(!floating);
    } else {
      setOwn(!open);
      onOpenChange?.(!open);
    }
  }

  return {
    collapsed,
    floating: floating && collapsed,
    handlePress,
    open: open && !collapsed,
    setFloating,
  };
}

export { useSubmenu };
export type { SubmenuState };
