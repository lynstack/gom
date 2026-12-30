import type { ComponentProps, ReactNode } from "react";
import { tableRecipe } from "@lynstack/gom-core/table";

/** Every native `<td>` attribute, `colSpan` among them, but those that HTML has dropped for CSS. */
interface TableCellProps extends Omit<
  ComponentProps<"td">,
  "align" | "valign" | "width"
> {
  /** What the row says in this column. Nothing, for a cell that is empty. */
  readonly children?: ReactNode;
  /**
   * For a column of numbers: at the end of the line, each digit as wide
   * as the next, never on two lines. Set it on the `TableHead` too.
   *
   * @default false
   */
  readonly numeric?: boolean | undefined;
  /** Classes for what the table does not set: `min-w-40`, `whitespace-nowrap`, a color. */
  readonly className?: string | undefined;
}

/** One cell of a row. */
function TableCell(props: TableCellProps): ReactNode {
  const { children, className, numeric, ...rest } = props;
  const classNames = tableRecipe({ classNames: { cell: className }, numeric });
  return (
    <td {...rest} className={classNames.cell} data-part="cell">
      {children}
    </td>
  );
}

export { TableCell };
export type { TableCellProps };
