import type { ComponentProps, ReactNode } from "react";
import { tableRecipe } from "@lynstack/gom-core/table";

/** Every native `<th>` attribute, `colSpan` among them, but those that HTML has dropped for CSS. */
interface TableHeadProps extends Omit<ComponentProps<"th">, "align" | "scope"> {
  /**
   * The name of the column or of the row. For a column whose name needs
   * no room, such as one of buttons, put it in a `<span>` with `sr-only`.
   */
  readonly children: ReactNode;
  /**
   * What it names: the column under it, or, with `row`, the row beside
   * it, as a screen reader says with each cell. Give each row one: what
   * the row is about.
   *
   * @default "col"
   */
  readonly scope?: "col" | "colgroup" | "row" | "rowgroup" | undefined;
  /**
   * For a column of numbers: its name stands over them, at the end of
   * the line.
   *
   * @default false
   */
  readonly numeric?: boolean | undefined;
  /** Classes for what the table does not set: the width of the column, `w-40`, `min-w-40`. */
  readonly className?: string | undefined;
}

/** The name of a column, in a TableHeader, or of a row, with `scope="row"`. */
function TableHead(props: TableHeadProps): ReactNode {
  const { children, className, numeric, scope = "col", ...rest } = props;
  const classNames = tableRecipe({
    classNames: { head: className },
    numeric,
    ofRow: scope.startsWith("row"),
  });
  return (
    <th {...rest} className={classNames.head} data-part="head" scope={scope}>
      {children}
    </th>
  );
}

export { TableHead };
export type { TableHeadProps };
