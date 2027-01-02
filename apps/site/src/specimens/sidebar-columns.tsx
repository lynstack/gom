import type { Parts, RowWords } from "@/specimens/specimen-sidebar-rows.tsx";
import {
  groupOf,
  listOf,
  rowOf,
  triggerOf,
} from "@/specimens/specimen-sidebar-rows.tsx";
import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactElement } from "react";
import { sidebarIcons } from "@/specimens/sidebar-icons.tsx";
import { sidebarRecipe } from "@lynstack/gom-react/sidebar";

/** What stands around a column, as the edge of the app that it is in. It is as wide as a phone lets it be. */
const FRAME =
  "max-w-full shrink-0 overflow-hidden rounded-2xl border border-border bg-background";

/** What a column adds to its recipe, which hides it on a phone: it is shown there too, no wider than its frame, which draws its edge. */
const SHOWN = "max-w-full border-e-0! max-md:flex!";

const INBOX: RowWords = {
  count: 12,
  current: true,
  icon: sidebarIcons.inbox,
  name: "Inbox",
};
const GLAZES: RowWords = { icon: sidebarIcons.file, name: "Glazes" };
const GLAZE_PAGES: readonly RowWords[] = [
  { name: "Celadon" },
  { name: "Crackle" },
];
const KILNS: RowWords = { icon: sidebarIcons.flame, name: "Kilns" };
const COLLAPSE: RowWords = { icon: sidebarIcons.panel, name: "Collapse" };
const FOOT: readonly RowWords[] = [
  { icon: sidebarIcons.help, name: "Help" },
  { icon: <Avatar identity={2} initials="LN" />, name: "Linh Nguyen" },
];

/** The actions of one recording, which a sidebar should not hold. */
const ACTIONS: readonly RowWords[] = [
  { icon: sidebarIcons.copy, name: "Copy the link" },
  { icon: sidebarIcons.download, name: "Download" },
  { icon: sidebarIcons.trash, name: "Delete" },
];

/** The pages under a row, in their place: beside a line. */
function pagesOf(parts: Parts): ReactElement {
  return (
    <div className={parts.itemContent} data-part="item-content">
      <div className={parts.itemBody} data-part="item-body">
        {listOf(sidebarRecipe({ nested: true }), GLAZE_PAGES)}
      </div>
    </div>
  );
}

/** The row that opens the pages of the glazes, with them under it unless the sidebar is collapsed. */
function submenuOf(parts: Parts, collapsed: boolean): ReactElement {
  return (
    <li className={parts.submenu} data-part="submenu">
      {triggerOf(parts, GLAZES, collapsed)}
      {!collapsed && pagesOf(parts)}
    </li>
  );
}

/** The groups of an app: the page that is opened most, then those of its workshop. */
function groupsOf(parts: Parts, collapsed: boolean): ReactElement {
  const workshop = (
    <ul className={parts.list} data-part="list">
      {submenuOf(parts, collapsed)}
      <li>{rowOf(parts, KILNS)}</li>
    </ul>
  );
  return (
    <div className={parts.body} data-part="body">
      {groupOf(parts, undefined, listOf(parts, [INBOX]))}
      {groupOf(parts, "Workshop", workshop)}
    </div>
  );
}

/** The top of the sidebar: the logo and the name of the app. */
function headerOf(parts: Parts): ReactElement {
  return (
    <div className={parts.header} data-part="header">
      <span className={parts.headerIcon} data-part="header-icon">
        {sidebarIcons.logo}
      </span>
      <span className={parts.headerText} data-part="header-text">
        Studio
      </span>
    </div>
  );
}

/** What stays in sight under the groups: the button that collapses the sidebar, the help and the account. */
function footOf(parts: Parts): ReactElement {
  return (
    <>
      <div className={parts.collapse} data-part="collapse">
        {rowOf(parts, COLLAPSE)}
      </div>
      <div className={parts.footer} data-part="footer">
        {FOOT.map((row: RowWords) => rowOf(parts, row))}
      </div>
    </>
  );
}

/** The sidebar of an app, standing still: with its words, or collapsed to its icons. */
function pagesColumn(collapsed: boolean): ReactElement {
  const parts = sidebarRecipe({ classNames: { root: SHOWN }, collapsed });
  return (
    <div className={FRAME}>
      <div className={parts.root} data-part="root">
        {headerOf(parts)}
        {groupsOf(parts, collapsed)}
        {footOf(parts)}
      </div>
    </div>
  );
}

/** A sidebar that holds the actions of one page, standing still. */
function actionsColumn(): ReactElement {
  const parts = sidebarRecipe({ classNames: { root: SHOWN } });
  const body = (
    <div className={parts.body} data-part="body">
      {groupOf(parts, undefined, listOf(parts, ACTIONS))}
    </div>
  );
  return (
    <div className={FRAME}>
      <div className={parts.root} data-part="root">
        {body}
      </div>
    </div>
  );
}

export { actionsColumn, GLAZE_PAGES, GLAZES, pagesColumn };
