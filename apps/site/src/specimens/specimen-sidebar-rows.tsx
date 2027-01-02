import type { ReactElement, ReactNode } from "react";
import { ChevronDownIcon } from "@lynstack/gom-react/icons/chevron-down";
import type { sidebarRecipe } from "@lynstack/gom-react/sidebar";

/** The classes of a sidebar's parts, as its recipe gives them. */
type Parts = ReturnType<typeof sidebarRecipe>;

/** A row of a sidebar that stands still: its icon, its name, and how many things wait there. */
interface RowWords {
  readonly count?: number;
  /** Whether it is the page that is open. */
  readonly current?: boolean;
  readonly icon?: Readonly<ReactElement>;
  readonly name: string;
}

/** What stands in a row: its icon, its name, and its number with the dot that stands for it. */
function insideOf(parts: Parts, row: RowWords): ReactNode {
  return (
    <>
      {row.icon !== undefined && (
        <span className={parts.icon} data-part="icon">
          {row.icon}
        </span>
      )}
      <span className={parts.itemText} data-part="item-text">
        {row.name}
      </span>
      {row.count !== undefined && (
        <>
          <span className={parts.count} data-part="count">
            {row.count}
          </span>
          <span className={parts.mark} data-part="mark" />
        </>
      )}
    </>
  );
}

/** A row that leads to a page, or does something. */
function rowOf(parts: Parts, row: RowWords): ReactElement {
  return (
    <span
      aria-current={row.current === true ? "page" : undefined}
      className={parts.item}
      data-part="item"
      key={row.name}
    >
      {insideOf(parts, row)}
    </span>
  );
}

/** Rows, as the list that holds them. */
function listOf(parts: Parts, rows: readonly RowWords[]): ReactElement {
  return (
    <ul className={parts.list} data-part="list">
      {rows.map((row: RowWords) => (
        <li key={row.name}>{rowOf(parts, row)}</li>
      ))}
    </ul>
  );
}

/** The row of a submenu, with its arrow: open in its place, or `floating` beside a collapsed sidebar. */
function triggerOf(
  parts: Parts,
  row: RowWords,
  floating: boolean,
): ReactElement {
  return (
    <span
      className={parts.triggerItem}
      data-floating={floating ? "" : undefined}
      data-part="trigger-item"
    >
      {insideOf(parts, row)}
      <ChevronDownIcon
        className={parts.itemIndicator}
        data-part="item-indicator"
        data-state={floating ? "closed" : "open"}
      />
    </span>
  );
}

/** The name of a group, and the line that stands for it once collapsed. */
function groupNameOf(parts: Parts, name: string): ReactNode {
  return (
    <>
      <span className={parts.itemGroupLabel} data-part="item-group-label">
        {name}
      </span>
      <span className={parts.separator} data-part="separator" />
    </>
  );
}

/** Rows that belong together, under their name or under none. */
function groupOf(
  parts: Parts,
  name: string | undefined,
  list: Readonly<ReactElement>,
): ReactElement {
  return (
    <div className={parts.itemGroup} data-part="item-group">
      {name !== undefined && groupNameOf(parts, name)}
      {list}
    </div>
  );
}

export { groupOf, listOf, rowOf, triggerOf };
export type { Parts, RowWords };
