"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "#src/button/button.tsx";
import { CheckboxGroup } from "#src/checkbox/checkbox-group.tsx";
import type { DataTableColumn } from "./data-table-props.ts";
import { Popover } from "#src/popover/popover.tsx";
import { SlidersIcon } from "#src/icons/sliders.tsx";
import type { TableModel } from "./table-model.ts";
import { isHidden } from "@lynstack/gom-core/data-table";

/** The ids of those of `columns` that `picks` picks. */
function idsOf<Row>(
  columns: readonly DataTableColumn<Row>[],
  picks: (id: string) => boolean,
): readonly string[] {
  return columns
    .map((column: DataTableColumn<Row>) => column.id)
    .filter((id: string) => picks(id));
}

/** The button that opens the list of the columns. It says how many are shown while some are hidden. */
function triggerOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  shown: number,
): ReactElement {
  const { classNames, elements, props } = model;
  const all = props.columns.length;
  return (
    <Button ref={elements.columnsButton} size="compact" variant="secondary">
      <SlidersIcon />
      <span className={classNames.columnsText} data-part="columns-text">
        {props.words.columns}
      </span>
      {shown === all ? undefined : (
        <span className={classNames.count} data-part="count">
          {`${shown}/${all}`}
        </span>
      )}
    </Button>
  );
}

/** Gives the columns back as the app wrote them, where the user has changed anything of them. */
function resetOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { layout = {}, onLayoutChange, words } = model.props;
  return Object.keys(layout).length === 0 ? undefined : (
    <div className={model.classNames.columnsReset} data-part="columns-reset">
      <Button
        onClick={() => {
          onLayoutChange?.({});
        }}
        size="sm"
        variant="ghost"
      >
        {words.resetColumns}
      </Button>
    </div>
  );
}

/** The columns that are shown, in a list that hides and shows them. The title always stays. */
function ColumnsButton<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { model } = props;
  const { columns, layout = {}, onLayoutChange, words } = model.props;
  const shown = idsOf(columns, (id: string) => !isHidden(layout, id));
  return (
    <Popover
      align="end"
      label={words.columns}
      size="sm"
      trigger={triggerOf(model, shown.length)}
    >
      <CheckboxGroup
        label={words.columns}
        onValueChange={(next: readonly string[]) => {
          const hidden = idsOf(columns, (id: string) => !next.includes(id));
          onLayoutChange?.({ ...layout, hidden });
        }}
        options={columns.map((column: DataTableColumn<Row>) => ({
          disabled: column.narrow === "title",
          label: column.header,
          value: column.id,
        }))}
        value={shown}
      />
      {resetOf(model)}
    </Popover>
  );
}

export { ColumnsButton };
