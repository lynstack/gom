"use client";

import type { ReactNode, Ref, RefObject } from "react";
import { useImperativeHandle, useRef } from "react";

import type { AreaText, AreaWordsClasses } from "./area-words.tsx";
import { AreaWords, actionId } from "./area-words.tsx";
import { describedBy, labelId } from "#src/shared/field-ids.ts";
import type { FilePickProps } from "./file-pick.ts";
import { UploadIcon } from "#src/icons/upload.tsx";
import { chosenTeller } from "./file-pick.ts";
import { useFileDrop } from "./use-file-drop.ts";

/** The corner of the edge, in px: that of the area, 16 px, less the line. */
const EDGE_CORNER = 15;

/** The classes of the area, as the recipe of a file upload gives them. */
interface FileUploadAreaClasses extends AreaWordsClasses {
  readonly arrow: string;
  readonly dropzone: string;
  readonly edge: string;
  readonly hiddenInput: string;
  readonly icon: string;
}

/** What the area reads of the props of its FileUpload. */
interface FileUploadAreaOptions extends AreaText, FilePickProps {
  readonly disabled?: boolean | undefined;
  readonly error?: ReactNode | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/** What FileUploadArea takes: the props of its FileUpload, and what its input is given. */
interface FileUploadAreaProps {
  readonly classNames: FileUploadAreaClasses;
  readonly id: string;
  /** Where the input is kept, for what gives it the focus. */
  readonly input: RefObject<HTMLInputElement | null>;
  readonly upload: FileUploadAreaOptions;
}

/**
 * The area of a FileUpload: the label of a native file input, which the
 * eye does not see, so that the whole of it opens the browser's window
 * of files, before the page has its JavaScript too. Files are dropped on
 * it.
 */
function FileUploadArea(props: FileUploadAreaProps): ReactNode {
  const { classNames, id, input, upload } = props;
  const { description, disabled, error } = upload;
  const area = useRef<HTMLLabelElement>(null);
  const dragging = useFileDrop(area, upload);
  // The input has one ref, the component's: the app's is handed what it holds.
  useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
    upload.ref,
    () => input.current,
    [input],
  );

  return (
    <label
      className={classNames.dropzone}
      data-dragging={dragging ? "" : undefined}
      data-part="dropzone"
      ref={area}
    >
      <input
        accept={upload.accept}
        aria-describedby={describedBy(id, description, error)}
        aria-invalid={Boolean(error) || undefined}
        aria-labelledby={`${labelId(id)} ${actionId(id)}`}
        className={classNames.hiddenInput}
        data-part="hidden-input"
        disabled={disabled}
        id={id}
        multiple={upload.multiple}
        onChange={chosenTeller(upload)}
        ref={input}
        type="file"
      />
      <svg
        aria-hidden="true"
        className={classNames.edge}
        data-part="edge"
        fill="none"
        stroke="currentColor"
      >
        <rect height="100%" rx={EDGE_CORNER} width="100%" />
      </svg>
      <span className={classNames.icon} data-part="icon">
        <UploadIcon className={classNames.arrow} data-part="arrow" />
      </span>
      <AreaWords classNames={classNames} id={id} words={upload} />
    </label>
  );
}

export { FileUploadArea };
