import type { ReactNode } from "react";
import { partsOfName } from "./file-name.ts";

/** The classes of the name of a file, as the recipe of a file upload gives them. */
interface ItemNameClasses {
  readonly itemName: string;
  readonly itemNameEnd: string;
  readonly itemNameStart: string;
}

/**
 * The name of a file: whole for a screen reader and for a copy, and as
 * the eye sees it in two parts, of which the first is cut.
 */
function ItemName(props: {
  readonly classNames: ItemNameClasses;
  readonly name: string;
}): ReactNode {
  const { classNames, name } = props;
  const [start, end] = partsOfName(name);
  return (
    <span className={classNames.itemName} data-part="item-name">
      <span className="sr-only">{name}</span>
      <span
        aria-hidden="true"
        className={classNames.itemNameStart}
        data-part="item-name-start"
      >
        {start}
      </span>
      <span
        aria-hidden="true"
        className={classNames.itemNameEnd}
        data-part="item-name-end"
      >
        {end}
      </span>
    </span>
  );
}

export { ItemName };
