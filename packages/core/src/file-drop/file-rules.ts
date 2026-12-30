/**
 * Which files a place takes, decided the same way for those that a user
 * drops and those they choose: a browser holds a drop to no `accept`,
 * and lets the user turn it off in its own window.
 */

/** What a place takes. Each rule left out takes everything. */
interface FileRules {
  /**
   * The types, written as in the `accept` of a file input: extensions
   * and MIME types with a comma between two, `".pdf,image/*"`.
   */
  readonly accept?: string | undefined;
  /** The largest size of each file, in bytes. */
  readonly maxSize?: number | undefined;
  /**
   * Whether it takes more than one file at a time.
   *
   * @default false
   */
  readonly multiple?: boolean | undefined;
}

/**
 * Why a file was not taken: `type`, it is none that `accept` names;
 * `size`, it is larger than `maxSize`; `count`, another file of the same
 * drop was taken, where one is; `folder`, it is a folder.
 */
type RejectedFileReason = "count" | "folder" | "size" | "type";

/** A file that was not taken, and why. */
interface RejectedFile {
  readonly file: Readonly<File>;
  readonly reason: RejectedFileReason;
}

/** What is told of the files that a user drops or chooses. */
interface FileHandlers {
  /**
   * Called with the files that the rules allow, never none of them. When
   * a drop has files of both kinds, it is called before `onFilesReject`.
   */
  readonly onFilesSelect: (files: readonly Readonly<File>[]) => void;
  /** Called with the files that the rules do not allow, never none of them, each with the reason. */
  readonly onFilesReject: (files: readonly RejectedFile[]) => void;
}

/** What `reasonOf` reads of a file. The page's own `File` is one. */
interface FileFacts {
  readonly name: string;
  readonly size: number;
  readonly type: string;
}

/** What a user dropped or chose: a file, and whether it stands for a folder. */
interface OfferedFile {
  readonly file: Readonly<File>;
  readonly folder: boolean;
}

/** What ends the name of a family of types: `image/*`. */
const ANY_OF_FAMILY = "/*";
/** The type that is every type. */
const ANY_TYPE = "*/*";

/** Whether `file` is what `token`, one entry of an `accept` in lower case, names. */
function isNamedBy(file: FileFacts, token: string): boolean {
  if (token.startsWith(".")) {
    return file.name.toLowerCase().endsWith(token);
  }
  const type = file.type.toLowerCase();
  return token.endsWith(ANY_OF_FAMILY)
    ? token === ANY_TYPE ||
        type.startsWith(token.slice(0, token.indexOf("/") + 1))
    : type === token;
}

/** Whether `accept` takes `file`. One that names nothing takes everything, as a file input does. */
function isAccepted(file: FileFacts, accept: string): boolean {
  const tokens = accept
    .toLowerCase()
    .split(",")
    .map((token: string) => token.trim())
    .filter((token: string) => token !== "");
  return (
    tokens.length === 0 ||
    tokens.some((token: string) => isNamedBy(file, token))
  );
}

/** Why `rules` do not allow `file`, taken by itself, or nothing when they do. */
function reasonOf(
  file: FileFacts,
  rules: FileRules,
): RejectedFileReason | undefined {
  if (!isAccepted(file, rules.accept ?? "")) {
    return "type";
  }
  return file.size > (rules.maxSize ?? Infinity) ? "size" : undefined;
}

/** What `rules` allow of a drop or of a choice, and what they do not. */
interface SortedFiles {
  readonly rejected: readonly RejectedFile[];
  readonly selected: readonly Readonly<File>[];
}

/** `offered`, sorted by `rules`. Where they take one file, it is the first that the other rules allow. */
function sortedBy(
  rules: FileRules,
  offered: readonly OfferedFile[],
): SortedFiles {
  const selected: Readonly<File>[] = [];
  const rejected: RejectedFile[] = [];
  for (const { file, folder } of offered) {
    const full = rules.multiple !== true && selected.length > 0;
    const reason = folder
      ? "folder"
      : (reasonOf(file, rules) ?? (full ? "count" : undefined));
    if (reason === undefined) {
      selected.push(file);
    } else {
      rejected.push({ file, reason });
    }
  }
  return { rejected, selected };
}

/**
 * Tells `options` of the files that a user dropped or chose, `offered`,
 * by its rules: first those that it takes, then those that it does not.
 */
function tellFiles(
  offered: readonly OfferedFile[],
  options: FileHandlers & FileRules,
): void {
  const { rejected, selected } = sortedBy(options, offered);
  if (selected.length > 0) {
    options.onFilesSelect(selected);
  }
  if (rejected.length > 0) {
    options.onFilesReject(rejected);
  }
}

export { tellFiles };
export type {
  FileHandlers,
  FileRules,
  OfferedFile,
  RejectedFile,
  RejectedFileReason,
};
