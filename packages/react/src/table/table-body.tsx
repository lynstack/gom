import type { ComponentProps, ReactNode } from "react";
import { tableRecipe } from "@lynstack/gom-core/table";

/** Every native `<tbody>` attribute. */
interface TableBodyProps extends ComponentProps<"tbody"> {
  /** A `TableRow` for each item. */
  readonly children: ReactNode;
  /** Classes for what the table does not set. */
  readonly className?: string | undefined;
}

/** The rows of a table. */
function TableBody(props: TableBodyProps): ReactNode {
  const { children, className, ...rest } = props;
  const classNames = tableRecipe({ classNames: { body: className } });
  return (
    <tbody {...rest} className={classNames.body} data-part="body">
      {children}
    </tbody>
  );
}

export { TableBody };
export type { TableBodyProps };
