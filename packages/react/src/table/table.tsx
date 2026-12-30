"use client";

import type { ReactNode, Ref } from "react";
import type { TableSize, TableVariant } from "@lynstack/gom-core/table";
import { tableRecipe } from "@lynstack/gom-core/table";
import { useId } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { ScrollBody } from "#src/shared/scroll-body.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Table: its name, its rows, and how it looks. */
interface TableProps extends DataAttributes {
  /**
   * The name of the table, shown above it: "Invoices". It is its
   * `<caption>`, which a screen reader reads when the user reaches the
   * table.
   */
  readonly label: ReactNode;
  /**
   * Hides the label, for a table right under a heading that says the
   * same. A screen reader still reads it.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /** The rows: a `TableHeader`, a `TableBody` and, for totals, a `TableFooter`. */
  readonly children: ReactNode;
  /**
   * What surrounds the rows: `plain`, lines between them, for a table in
   * a page, or `card`, a card around them all, whose header stays in
   * sight while the rows scroll.
   *
   * @default "plain"
   */
  readonly variant?: TableVariant | undefined;
  /**
   * The height of a row on one line: 45 px for `md`, 37 px for `sm`.
   *
   * @default "md"
   */
  readonly size?: TableSize | undefined;
  /**
   * Classes for layout only, on the box around the table: margin, width,
   * and the most height it takes, `max-h-96`, past which its rows scroll.
   */
  readonly className?: string | undefined;
  /** The `id` of the box around the table. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the box around the table, a `<div>`, which is what scrolls. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Rows and columns of data, as the browser's own `<table>`. One wider
 * than its place scrolls sideways within itself, so that the page never
 * does, and takes the focus while it scrolls, so that the keys scroll it.
 * It only shows: sorting, selecting and filtering are your app's.
 */
function Table(props: TableProps): ReactNode {
  const { labelHidden, size = "md", variant = "plain" } = props;
  const name = useId();
  const classNames = tableRecipe({
    classNames: { root: props.className },
    labelHidden,
    variant,
  });
  const label = (
    <span className={classNames.label} data-part="label" id={name}>
      {props.label}
    </span>
  );
  return (
    <ScrollBody
      app={{
        ...dataAttributesOf(props),
        "data-size": size,
        "data-variant": variant,
      }}
      bodyRef={props.ref}
      className={classNames.root}
      id={props.id}
      namedBy={name}
      part="root"
    >
      <table className={classNames.table} data-part="table">
        <caption className={classNames.caption} data-part="caption">
          {label}
        </caption>
        {props.children}
      </table>
    </ScrollBody>
  );
}

export { Table };
export type { TableProps };
