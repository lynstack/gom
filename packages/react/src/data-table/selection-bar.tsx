"use client";

import { Button } from "#src/button/button.tsx";
import { IconButton } from "#src/icon-button/icon-button.tsx";
import type { ReactNode } from "react";
import type { TableModel } from "./table-model.ts";
import { XIcon } from "#src/icons/x.tsx";

/** A button in the line that says how many rows are selected. */
function linkOf(label: string, onClick: () => void): ReactNode {
  return (
    <Button
      className="@max-[40rem]/table:-ms-3 @max-[40rem]/table:-mt-2 @max-[40rem]/table:-mb-1"
      onClick={onClick}
      size="sm"
      variant="link"
    >
      {label}
    </Button>
  );
}

/** What selects more: the rest of the page on a phone, which has no header, then every row that matches. */
function moreOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { classNames, props, selecting } = model;
  const { rowCount, words } = props;
  if (selecting.page !== true && selecting.selection.kind === "rows") {
    return (
      <span className={classNames.selectionPage} data-part="selection-page">
        {linkOf(words.selectPage, selecting.togglePage)}
      </span>
    );
  }
  return selecting.offersAll
    ? linkOf(words.selectAll(rowCount), selecting.selectAll)
    : undefined;
}

/** How many rows are selected, in the words of the app. */
function countOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): string {
  const { rowCount, words } = model.props;
  const { count, elsewhere, selection } = model.selecting;
  return selection.kind === "rows"
    ? words.selected(count ?? 0, elsewhere)
    : words.selectedAll(count, rowCount);
}

/** The bar that stands under the table while rows are selected, with what the app can do with them. */
function SelectionBar<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { classNames, props: table, selecting } = props.model;
  const { bulkActions, words } = table;
  return selecting.count === 0 ? undefined : (
    <fieldset
      aria-label={words.selection}
      className={classNames.selection}
      data-part="selection"
    >
      <IconButton
        label={words.clear}
        onClick={() => {
          selecting.clear();
        }}
        size="sm"
      >
        <XIcon />
      </IconButton>
      <div className={classNames.selectionText} data-part="selection-text">
        {countOf(props.model)}
        {moreOf(props.model)}
      </div>
      <div
        className={classNames.selectionActions}
        data-part="selection-actions"
      >
        {bulkActions?.(selecting.selection, selecting.count)}
      </div>
    </fieldset>
  );
}

export { SelectionBar };
