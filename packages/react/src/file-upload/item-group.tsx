import type { ReactNode } from "react";

/** What an ItemGroup takes: the files, and the id of the label that names their list. */
interface ItemGroupProps {
  readonly children: ReactNode;
  readonly className: string;
  readonly labelledBy: string;
}

/** The list of the files under the area of a FileUpload, once the app gives it some. */
function ItemGroup(props: ItemGroupProps): ReactNode {
  return (
    Boolean(props.children) && (
      <ul
        aria-labelledby={props.labelledBy}
        className={props.className}
        data-part="item-group"
      >
        {props.children}
      </ul>
    )
  );
}

export { ItemGroup };
