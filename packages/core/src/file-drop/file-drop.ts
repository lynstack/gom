/**
 * Files dropped on a part of a page, or on the whole of it: which part a
 * drag is over, which files it takes, and nothing lost by a near miss.
 */
import type { FileHandlers, FileRules, OfferedFile } from "./file-rules.ts";
import { tellFiles } from "./file-rules.ts";

/** What `takeDroppedFiles` takes: the rules, and what it tells. */
interface FileDropOptions extends FileHandlers, FileRules {
  /**
   * Called with `true` when files are dragged over the element, and with
   * `false` when they leave it or are dropped. Show it, so that the user
   * knows where to let go.
   */
  readonly onDraggingChange?: ((dragging: boolean) => void) | undefined;
  /**
   * Whether it takes files also where something inside the element has
   * called `preventDefault()` on the drag, as a code editor does. By
   * default that says that the files are taken already. With `true`, keep
   * what prevented it from using the files too: an editor may insert
   * their text. A `FileUpload`, another element given to
   * `takeDroppedFiles` and a file input keep theirs either way.
   *
   * @default false
   */
  readonly takePrevented?: boolean | undefined;
}

/** An item of a drag, as the browser holds it. */
interface DraggedItem {
  readonly getAsFile: () => Readonly<File> | null;
  readonly kind: string;
  readonly webkitGetAsEntry: () => {
    readonly isDirectory: boolean;
    readonly name: string;
  } | null;
}

/** A list as the browser holds it, to be read through. */
interface Listed<Item> {
  readonly [Symbol.iterator]: () => Iterator<Item>;
}

/** What a drag carries. A page that no browser draws may give no `items`. */
interface Carried {
  readonly dropEffect: string;
  readonly files: Listed<Readonly<File>>;
  readonly items?: Listed<DraggedItem> | undefined;
  readonly types: readonly string[];
}

/** What a page tells of a drag. The page's own `DragEvent` is one. */
interface Drag {
  readonly composedPath: () => readonly unknown[];
  readonly dataTransfer: Carried | null;
  readonly defaultPrevented: boolean;
  readonly preventDefault: () => void;
  readonly target: unknown;
}

/** What a page tells of files that are dragged over a part of it. */
type DragTold = "dragenter" | "dragleave" | "dragover" | "drop";

/** What tells of a drag: an element, and the page it is in. */
interface DragTeller {
  readonly addEventListener: (
    type: DragTold,
    tell: (event: Drag) => void,
    options: { readonly signal: Readonly<AbortSignal> },
  ) => void;
}

/** What `takeDroppedFiles` takes the files of. The page's own `HTMLElement` is one. */
interface DropTarget extends DragTeller {
  readonly ownerDocument: DragTeller;
}

/** An enabled file input, which takes what is dropped on it by itself. */
const FILE_INPUT = "input[type=file]:enabled";

/** What `event` carries when that is files, and not a link or a text of a page. */
function filesOf(event: Drag): Carried | undefined {
  const carried = event.dataTransfer;
  return carried?.types.includes("Files") === true ? carried : undefined;
}

/** The drags that a place has answered: a place around it leaves them to it. */
const answered = new WeakSet<Drag>();

/**
 * Whether nothing under the pointer takes the files of `event`: no other
 * place of the page, no file input, and unless `evenPrevented`, nothing
 * that prevented what the browser does with them.
 */
function isFree(event: Drag, evenPrevented = false): boolean {
  const { target } = event;
  return (
    !answered.has(event) &&
    (evenPrevented || !event.defaultPrevented) &&
    !(target instanceof Element && target.matches(FILE_INPUT))
  );
}

/** Says that what `event` carries may be let go here, as a copy, or that it may not. */
function answer(event: Drag, carried: Carried, taken: boolean): void {
  event.preventDefault();
  answered.add(event);
  Object.assign(carried, { dropEffect: taken ? "copy" : "none" });
}

/** The file that `item` holds. A browser may give none for a folder, which has a name still. */
function offeredBy(item: DraggedItem): readonly OfferedFile[] {
  const entry = item.webkitGetAsEntry();
  const folder = entry?.isDirectory === true;
  const file =
    item.getAsFile() ?? (folder ? new File([], entry.name) : undefined);
  return file === undefined ? [] : [{ file, folder }];
}

/** The files that `carried` holds, which can be read only while the drop is told. */
function offeredIn(carried: Carried): readonly OfferedFile[] {
  const items = [...(carried.items ?? [])].filter(
    (item: DraggedItem) => item.kind === "file",
  );
  return items.length > 0
    ? items.flatMap((item: DraggedItem) => offeredBy(item))
    : [...carried.files].map((file: Readonly<File>) => ({
        file,
        folder: false,
      }));
}

/** What a place does when the page tells it of a drag. */
interface Place {
  /** The files are let go on it. */
  readonly drop: (event: Drag) => void;
  /** The files come over it, or stay over it. */
  readonly follow: (event: Drag) => void;
  /** The files leave a part of it, for another part or for outside. */
  readonly leave: (event: Drag) => void;
  /** Nothing is dragged over it any more. */
  readonly release: () => void;
}

/**
 * What takes the files let go on a part of the page, and remembers what
 * of it they are over. They come over a part before they leave the one
 * before it, so they are gone from the whole when they leave the part
 * they came over last: Safari does not say where they leave for.
 */
function placeOf(options: FileDropOptions): Place {
  let dragging = false;
  let over: unknown;

  function show(next: boolean): void {
    if (next !== dragging) {
      dragging = next;
      options.onDraggingChange?.(next);
    }
  }

  function release(): void {
    show(false);
  }

  function isMine(event: Drag): boolean {
    return isFree(event, options.takePrevented);
  }

  return {
    drop: (event: Drag): void => {
      const carried = filesOf(event);
      const free = isMine(event);
      release();
      if (carried !== undefined && free) {
        answer(event, carried, true);
        tellFiles(offeredIn(carried), options);
      }
    },
    follow: (event: Drag): void => {
      const carried = filesOf(event);
      if (carried === undefined) {
        return;
      }
      const free = isMine(event);
      over = event.target;
      if (free) {
        answer(event, carried, true);
      }
      show(free);
    },
    leave: (event: Drag): void => {
      if (event.target === over) {
        release();
      }
    },
    release,
  };
}

/** Keeps the browser from opening files let go where nothing takes them, in place of the page. */
function refuse(event: Drag): void {
  const carried = filesOf(event);
  if (carried !== undefined && isFree(event)) {
    answer(event, carried, false);
  }
}

/**
 * Takes the files that a user drops on `element`: a part of the page, or
 * `document.body` for a drop anywhere on it. It tells `options` of them,
 * those that the rules allow and those that they do not. A place inside
 * another takes its own files, and so does a file input.
 *
 * Until it is stopped, files dropped anywhere else on the page do
 * nothing: a browser would leave the page to open them.
 *
 * @returns What stops it, to call when the element leaves the page.
 */
function takeDroppedFiles(
  element: DropTarget,
  options: FileDropOptions,
): () => void {
  const place = placeOf(options);
  const stopped = new AbortController();
  const { signal } = stopped;

  function followPage(event: Drag): void {
    // What the files were over may have left the page, and told nothing.
    if (!event.composedPath().includes(element)) {
      place.release();
    }
    refuse(event);
  }

  for (const [type, tell] of [
    ["dragenter", place.follow],
    ["dragover", place.follow],
    ["dragleave", place.leave],
    ["drop", place.drop],
  ] as const) {
    element.addEventListener(type, tell, { signal });
  }
  for (const type of ["dragover", "drop"] as const) {
    element.ownerDocument.addEventListener(type, followPage, { signal });
  }

  return (): void => {
    stopped.abort();
    place.release();
  };
}

export { takeDroppedFiles };
export { tellFiles } from "./file-rules.ts";
export type { DropTarget, FileDropOptions };
export type {
  FileHandlers,
  FileRules,
  OfferedFile,
  RejectedFile,
  RejectedFileReason,
} from "./file-rules.ts";
