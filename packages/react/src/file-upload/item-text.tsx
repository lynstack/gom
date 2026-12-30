import { CheckIcon } from "#src/icons/check.tsx";
import { ProgressBar } from "#src/progress-bar/progress-bar.tsx";
import type { ReactNode } from "react";

/** The classes of the line under the name of a file, as the recipe of a file upload gives them. */
interface ItemTextClasses {
  readonly itemDetail: string;
  readonly itemIndicator: string;
  readonly itemText: string;
}

/** What the line says of the file, as a FileUploadItem takes it. */
interface ItemFacts {
  readonly detail?: ReactNode | undefined;
  readonly done?: boolean | undefined;
  readonly name: string;
  readonly progress?: number | undefined;
}

/** The line under the name: the bar, the check, and the words of the app. Nothing when it has none of them. */
function ItemText(props: {
  readonly classNames: ItemTextClasses;
  readonly item: ItemFacts;
}): ReactNode {
  const { classNames, item } = props;
  const { detail, done = false, progress } = item;
  const worded = Boolean(detail);
  return (
    (done || worded || progress !== undefined) && (
      <span className={classNames.itemText} data-part="item-text">
        {progress !== undefined && (
          <ProgressBar
            className="me-1 min-w-0 flex-1"
            label={item.name}
            value={progress}
          />
        )}
        {done && (
          <CheckIcon
            className={classNames.itemIndicator}
            data-part="item-indicator"
          />
        )}
        {worded && (
          <span className={classNames.itemDetail} data-part="item-detail">
            {detail}
          </span>
        )}
      </span>
    )
  );
}

export { ItemText };
