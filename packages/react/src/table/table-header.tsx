import type { ComponentProps, ReactNode } from "react";
import { tableRecipe } from "@lynstack/gom-core/table";

/** Every native `<thead>` attribute. */
interface TableHeaderProps extends ComponentProps<"thead"> {
  /** One `TableRow`, with a `TableHead` for each column. */
  readonly children: ReactNode;
  /** Classes for what the table does not set. */
  readonly className?: string | undefined;
}

/** The names of the columns, above the rows. In a table in a card it stays in sight while the rows scroll. */
function TableHeader(props: TableHeaderProps): ReactNode {
  const { children, className, ...rest } = props;
  const classNames = tableRecipe({ classNames: { header: className } });
  return (
    <thead {...rest} className={classNames.header} data-part="header">
      {children}
    </thead>
  );
}

export { TableHeader };
export type { TableHeaderProps };
