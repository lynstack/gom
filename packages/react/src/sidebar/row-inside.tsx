import type { ReactElement, ReactNode } from "react";

/** The classes of what stands in a row, as the recipe of a sidebar gives them. */
interface RowClasses {
  readonly count: string;
  readonly icon: string;
  readonly itemText: string;
  readonly mark: string;
}

/** What a RowInside takes: what the row says, its icon and its number. */
interface RowInsideProps {
  readonly children: ReactNode;
  readonly classNames: RowClasses;
  readonly count?: ReactNode | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  /** What stands at the end of the row, after its words. */
  readonly indicator?: ReactNode | undefined;
}

/** What parts the name of a row from its number, for who hears them as one name: each is a box of its own, with no space between. */
const APART = " ";

/** A number at the end of a row, with the dot that stands for it once the sidebar is collapsed. */
function countOf(props: RowInsideProps): ReactNode {
  const { classNames, count } = props;
  return (
    <>
      {APART}
      <span className={classNames.count} data-part="count">
        {count}
      </span>
      <span aria-hidden="true" className={classNames.mark} data-part="mark" />
    </>
  );
}

/** What stands in a row of a sidebar: its icon, its words, its number, and its arrow. */
function RowInside(props: RowInsideProps): ReactNode {
  const { classNames, icon } = props;
  return (
    <>
      {icon !== undefined && (
        <span aria-hidden="true" className={classNames.icon} data-part="icon">
          {icon}
        </span>
      )}
      <span className={classNames.itemText} data-part="item-text">
        {props.children}
      </span>
      {props.count !== undefined && countOf(props)}
      {props.indicator}
    </>
  );
}

export { RowInside };
export type { RowClasses };
