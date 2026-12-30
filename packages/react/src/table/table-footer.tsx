import type { ComponentProps, ReactNode } from "react";
import { tableRecipe } from "@lynstack/gom-core/table";

/** Every native `<tfoot>` attribute. */
interface TableFooterProps extends ComponentProps<"tfoot"> {
  /** A `TableRow` for each total. */
  readonly children: ReactNode;
  /** Classes for what the table does not set. */
  readonly className?: string | undefined;
}

/** The totals of a table, under its rows, at weight 600. */
function TableFooter(props: TableFooterProps): ReactNode {
  const { children, className, ...rest } = props;
  const classNames = tableRecipe({ classNames: { footer: className } });
  return (
    <tfoot {...rest} className={classNames.footer} data-part="footer">
      {children}
    </tfoot>
  );
}

export { TableFooter };
export type { TableFooterProps };
