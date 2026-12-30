"use client";

import type { ReactNode, Ref } from "react";
import type { FileUploadSize } from "@lynstack/gom-core/file-upload";
import { fileUploadRecipe } from "@lynstack/gom-core/file-upload";
import { useRef } from "react";

import { errorId, labelId, useControlId } from "#src/shared/field-ids.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { FilePickProps } from "./file-pick.ts";
import { FileUploadArea } from "./file-upload-area.tsx";
import { ItemGroup } from "./item-group.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useKeptFocus } from "./use-kept-focus.ts";

/** The props of a FileUpload: its words, the files it takes, and the files it shows. */
interface FileUploadProps extends DataAttributes, FilePickProps {
  /**
   * The label, above the area. With `action` it is the accessible name of
   * the file input: "Attachments Choose files".
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually, where a heading beside it already names the
   * files. Screen readers still read it.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /** The text to press, in the area: "Choose files". */
  readonly action: ReactNode;
  /**
   * The text after `action`: "or drop them here". It is not shown on a
   * touch screen, where nothing is dragged.
   */
  readonly dropText?: ReactNode | undefined;
  /**
   * The limits, under `action`: which files, and how large. A screen
   * reader reads it through `aria-describedby`. Nothing renders for
   * `undefined`, `null`, `false` and `""`.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message, under the area, whose edge turns to
   * `destructive`. It sets `aria-invalid`, and a screen reader reads it
   * through `aria-describedby`. Nothing renders for `undefined`, `null`,
   * `false` and `""`.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The size of the area: `md` is a column, and `sm` one row, 64 px tall,
   * for a dialog, or once there are files under it.
   *
   * @default "md"
   */
  readonly size?: FileUploadSize | undefined;
  /**
   * The native `disabled` attribute: the user cannot pick a file, or drop
   * one. The files stay as they are, so that one can still be removed.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /**
   * The files, each a `FileUploadItem`, in a list under the area. The
   * list takes its accessible name from `label`.
   */
  readonly children?: ReactNode | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the file input. The ids of the words around it derive from
   * it, such as `-label` and `-error`. Without it, React generates one
   * (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<input type="file">`, which is the element that receives focus: use it to move focus to the area. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * An area where the user picks files, by a press or by a drop, with the
 * files under it. It hands the files to the app and uploads nothing: the
 * app draws each file, with how far it is, as a FileUploadItem. For a
 * button alone, use a FileUploadButton.
 */
function FileUpload(props: FileUploadProps): ReactNode {
  const { disabled, error } = props;
  const id = useControlId(props.id);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useKeptFocus(root, input);
  const classNames = fileUploadRecipe({
    classNames: { root: props.className },
    disabled,
    invalid: Boolean(error),
    labelHidden: props.labelHidden,
    size: props.size,
  });

  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
      ref={root}
    >
      <label
        className={classNames.label}
        data-part="label"
        htmlFor={id}
        id={labelId(id)}
      >
        {props.label}
      </label>
      <FileUploadArea
        classNames={classNames}
        id={id}
        input={input}
        upload={props}
      />
      {Boolean(error) && (
        <span
          className={classNames.errorText}
          data-part="error-text"
          id={errorId(id)}
        >
          {error}
        </span>
      )}
      <ItemGroup className={classNames.itemGroup} labelledBy={labelId(id)}>
        {props.children}
      </ItemGroup>
    </div>
  );
}

export { FileUpload };
export type { FileUploadProps };
