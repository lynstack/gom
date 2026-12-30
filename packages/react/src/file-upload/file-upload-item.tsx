import type { ReactNode, Ref } from "react";
import { fileUploadRecipe } from "@lynstack/gom-core/file-upload";

import { AlertIcon } from "#src/icons/alert.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { FileIcon } from "#src/icons/file.tsx";
import { ItemName } from "./item-name.tsx";
import { ItemText } from "./item-text.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a FileUploadItem: one file, how far it is, and what the user can do with it. */
interface FileUploadItemProps extends DataAttributes {
  /**
   * The name of the file, on one line. One that is too long is cut
   * before its extension: "minutes-of….pdf".
   */
  readonly name: string;
  /**
   * What stands under the name: the size, "1.2 MB", or with `progress`
   * how far the upload is, "62%", at the end of the bar.
   */
  readonly detail?: ReactNode | undefined;
  /**
   * How far the upload is, in percent, 0 to 100: a ProgressBar under the
   * name. When omitted, there is no bar.
   */
  readonly progress?: number | undefined;
  /**
   * Whether the file is uploaded: a check before `detail`. A screen
   * reader does not read the check: say it in `detail` too, "Uploaded",
   * or announce it.
   *
   * @default false
   */
  readonly done?: boolean | undefined;
  /**
   * Why the file failed: "Connection lost". It takes the place of the
   * bar and of `detail`. Nothing renders for `undefined`, `null`, `false`
   * and `""`.
   */
  readonly error?: ReactNode | undefined;
  /**
   * A thumbnail in place of the icon, cropped to a square of 40 px: an
   * `<img>` with `className="size-full object-cover"` and an empty `alt`.
   */
  readonly picture?: ReactNode | undefined;
  /**
   * What the user can do with the file: IconButtons of the size `sm`, to
   * cancel, to retry, to remove. Name the file in each label: "Remove
   * report.pdf".
   */
  readonly actions?: ReactNode | undefined;
  /** Classes for layout only, on the `<li>`: margin. */
  readonly className?: string | undefined;
  /** The `id` of the `<li>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<li>`. */
  readonly ref?: Ref<HTMLLIElement> | undefined;
}

/** One file of a FileUpload: its name, how far its upload is or why it failed, and its buttons. */
function FileUploadItem(props: FileUploadItemProps): ReactNode {
  const { actions, error, name, picture } = props;
  const failed = Boolean(error);
  const classNames = fileUploadRecipe({
    classNames: { item: props.className },
    failed,
  });
  const Sheet = failed ? AlertIcon : FileIcon;
  return (
    <li
      {...dataAttributesOf(props)}
      className={classNames.item}
      data-part="item"
      id={props.id}
      ref={props.ref}
    >
      <span className={classNames.itemPreview} data-part="item-preview">
        {picture ?? <Sheet className="size-5" />}
      </span>
      <span className={classNames.itemContent} data-part="item-content">
        <ItemName classNames={classNames} name={name} />
        {failed ? (
          <span
            className={classNames.itemErrorText}
            data-part="item-error-text"
          >
            {error}
          </span>
        ) : (
          <ItemText classNames={classNames} item={props} />
        )}
      </span>
      {Boolean(actions) && (
        <span className={classNames.itemActions} data-part="item-actions">
          {actions}
        </span>
      )}
    </li>
  );
}

export { FileUploadItem };
export type { FileUploadItemProps };
