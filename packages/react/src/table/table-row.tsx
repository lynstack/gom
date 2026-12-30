import type { ComponentProps, ReactNode } from "react";

/** Every native `<tr>` attribute. */
interface TableRowProps extends ComponentProps<"tr"> {
  /** A `TableHead` that names the row, and a `TableCell` for each other column. */
  readonly children: ReactNode;
  /** Classes for what the table does not set. */
  readonly className?: string | undefined;
}

/** One row of a table: of its header, its body or its footer. */
function TableRow(props: TableRowProps): ReactNode {
  const { children, ...rest } = props;
  return (
    <tr {...rest} data-part="row">
      {children}
    </tr>
  );
}

export { TableRow };
export type { TableRowProps };
