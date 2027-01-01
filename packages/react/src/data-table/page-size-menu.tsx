"use client";

import { Button } from "#src/button/button.tsx";
import { ChevronDownIcon } from "#src/icons/chevron-down.tsx";
import type { DataTableQuery } from "@lynstack/gom-core/data-table";
import type { DataTableWords } from "./data-table-words.ts";
import { Menu } from "#src/menu/menu.tsx";
import { MenuRadioGroup } from "#src/menu/menu-radio-group.tsx";
import { MenuRadioItem } from "#src/menu/menu-radio-item.tsx";
import type { ReactNode } from "react";
import { withPageSize } from "@lynstack/gom-core/data-table";

/** What a PageSizeMenu takes: the sizes, and the query that one of them changes. */
interface PageSizeMenuProps<Filters extends object> {
  /** Whether the pages have cursors, so that another size starts again from the first. */
  readonly byCursor: boolean;
  readonly onQueryChange: (query: DataTableQuery<Filters>) => void;
  readonly query: DataTableQuery<Filters>;
  readonly sizes: readonly number[];
  readonly words: DataTableWords;
}

/** The button that says how many rows a page has, and opens the other sizes. */
function PageSizeMenu<Filters extends object>(
  props: PageSizeMenuProps<Filters>,
): ReactNode {
  const { byCursor, onQueryChange, query, sizes, words } = props;
  return (
    <Menu
      align="end"
      trigger={
        <Button size="sm" variant="ghost">
          {words.pageSize(query.pageSize)}
          <ChevronDownIcon />
        </Button>
      }
    >
      <MenuRadioGroup
        label={words.pageSizes}
        onValueChange={(value: string) => {
          onQueryChange(withPageSize(query, Number(value), byCursor));
        }}
        value={String(query.pageSize)}
      >
        {sizes.map((size: number): ReactNode => (
          <MenuRadioItem key={size} value={String(size)}>
            {words.pageSize(size)}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </Menu>
  );
}

export { PageSizeMenu };
