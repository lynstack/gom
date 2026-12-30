import type { RejectedFile } from "@lynstack/gom-core/file-drop";
import type { SyntheticEvent } from "react";
import { tellFiles } from "@lynstack/gom-core/file-drop";

/** The props that a FileUpload and a FileUploadButton share: which files are taken, and what is told of them. */
interface FilePickProps {
  /**
   * Called with the files that the user picked and the rules allow. The
   * list is never empty. The component keeps none of them: upload them,
   * or put them in state, here. When some of the files were rejected,
   * `onFilesReject` is called right after.
   */
  readonly onFilesSelect: (files: readonly Readonly<File>[]) => void;
  /**
   * Called with the files that the rules do not allow, each as
   * `{ file, reason }`. The list is never empty. `reason` is `"type"`,
   * `"size"`, `"count"` (more than one file dropped without `multiple`:
   * the first one allowed is selected) or `"folder"`. Tell the user why.
   */
  readonly onFilesReject: (files: readonly RejectedFile[]) => void;
  /**
   * The file types allowed, as in the native attribute: extensions and
   * MIME types, separated by commas, `".pdf,image/*"`. It is also checked
   * after the user picks. Name an extension for a type that an operating
   * system may not know, such as `.heic`: its MIME type is empty there.
   */
  readonly accept?: string | undefined;
  /** The largest size of each file, in bytes. */
  readonly maxSize?: number | undefined;
  /**
   * Whether the user can pick more than one file at a time.
   *
   * @default false
   */
  readonly multiple?: boolean | undefined;
}

/**
 * What a file input does when the user has chosen: it tells `options` of
 * the files, and forgets them, so that the same file can be chosen again
 * once it was removed, or once its upload failed.
 */
function chosenTeller(
  options: FilePickProps,
): (event: SyntheticEvent<HTMLInputElement>) => void {
  return (event: SyntheticEvent<HTMLInputElement>): void => {
    const input = event.currentTarget;
    const offered = [...(input.files ?? [])].map((file: Readonly<File>) => ({
      file,
      folder: false,
    }));
    input.value = "";
    tellFiles(offered, options);
  };
}

export { chosenTeller };
export type { FilePickProps };
