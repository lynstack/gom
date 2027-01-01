import type { FileDropOptions, RejectedFile } from "./file-drop.entry.ts";
import { createEvent, fireEvent } from "@testing-library/react";
import { describe, expect, it, onTestFinished } from "vitest";
import { takeDroppedFiles } from "./file-drop.entry.ts";

/** A folder as a browser hands it on, by its entry alone or with a file that stands for it. */
interface Folder {
  readonly file?: Readonly<File>;
  readonly name: string;
}

/** What a test drags: files, and a folder. */
interface Dragged {
  readonly files?: readonly Readonly<File>[];
  readonly folder?: Folder;
}

/** An item of a drag named `name`, as a browser hands it on. */
function itemOf(
  name: string,
  file: Readonly<File> | undefined,
  isDirectory: boolean,
): object {
  return {
    getAsFile: (): unknown => file,
    kind: "file",
    webkitGetAsEntry: (): unknown => ({ isDirectory, name }),
  };
}

/** What a browser holds of `dragged`: jsdom drags nothing itself. */
function carrying(dragged: Dragged): object {
  const { files = [], folder } = dragged;
  const folders =
    folder === undefined ? [] : [itemOf(folder.name, folder.file, true)];
  return {
    dropEffect: "none",
    files,
    items: [
      ...folders,
      ...files.map((file: Readonly<File>) => itemOf(file.name, file, false)),
    ],
    types: ["Files"],
  };
}

const PDF = new File(["pdf"], "bao-cao.pdf", { type: "application/pdf" });
const PNG = new File(["png"], "anh.png", { type: "image/png" });

/** What a drag tells an element, by the name of its event. */
type DragName = "dragEnter" | "dragLeave" | "dragOver" | "drop";

/** Tells `element` of a drag: whether the page answered, and what it said it does with the files. */
function tell(
  element: Element,
  name: DragName,
  dataTransfer: object = carrying({ files: [PDF] }),
): { readonly answered: boolean; readonly effect: unknown } {
  const event = createEvent[name](element, { dataTransfer });
  fireEvent(element, event);
  return {
    answered: event.defaultPrevented,
    effect: Reflect.get(dataTransfer, "dropEffect"),
  };
}

/** A page with a place that takes files, a part inside it, and a part beside it. */
interface Page extends Listened {
  readonly beside: Element;
  readonly inside: Element;
  readonly place: Element;
}

/** What a place told, in its order, and what stops it. */
interface Listened {
  readonly stop: () => void;
  readonly told: readonly string[];
}

/** Listens to what is dropped on `element` until the test ends. */
function listen(
  element: Element,
  rules: Partial<FileDropOptions> = {},
): Listened {
  const told: string[] = [];
  if (!(element instanceof HTMLElement)) {
    throw new TypeError("The element takes no drop.");
  }
  const stop = takeDroppedFiles(element, {
    multiple: true,
    ...rules,
    onDraggingChange: (dragging: boolean) => {
      told.push(dragging ? "over" : "away");
    },
    onFilesReject: (files: readonly RejectedFile[]) => {
      told.push(
        ...files.map((one: RejectedFile) => `${one.file.name}: ${one.reason}`),
      );
    },
    onFilesSelect: (files: readonly Readonly<File>[]) => {
      told.push(...files.map((file: Readonly<File>) => file.name));
    },
  });
  onTestFinished(stop);
  return { stop, told };
}

/** A page with a place that takes files by `rules`, a part inside it, and a part beside it. */
function pageOf(rules: Partial<FileDropOptions> = {}): Page {
  const [place, inside, beside] = ["section", "div", "p"].map((tag: string) =>
    document.createElement(tag),
  );
  if (place === undefined || inside === undefined || beside === undefined) {
    throw new Error("The page has no parts.");
  }
  place.append(inside);
  document.body.append(place, beside);
  return { beside, inside, place, ...listen(place, rules) };
}

/** Does what a code editor does to a drag, so that the browser does nothing with it. */
function prevent(event: { readonly preventDefault: () => void }): void {
  event.preventDefault();
}

describe(takeDroppedFiles, () => {
  it("takes the files dropped on the element, and tells that they came and left", () => {
    const { inside, told } = pageOf();

    expect(tell(inside, "dragEnter").answered).toBe(true);
    expect(tell(inside, "dragOver")).toStrictEqual({
      answered: true,
      effect: "copy",
    });
    expect(told).toStrictEqual(["over"]);
    expect(tell(inside, "drop").answered).toBe(true);
    expect(told).toStrictEqual(["over", "away", "bao-cao.pdf"]);
  });

  it("holds a drop to the rules, and hands on first what it takes", () => {
    const { place, told } = pageOf({ accept: ".pdf" });
    tell(place, "drop", carrying({ files: [PNG, PDF] }));

    expect(told).toStrictEqual(["bao-cao.pdf", "anh.png: type"]);
  });

  it.each<[string, Folder]>([
    ["a file that stands for it", { file: new File([], "Ảnh"), name: "Ảnh" }],
    ["no file", { name: "Ảnh" }],
  ])(
    "refuses a folder by its name, which the browser gives with %s",
    (_name: string, folder: Folder) => {
      const { place, told } = pageOf();
      tell(place, "drop", carrying({ files: [PDF], folder }));

      expect(told).toStrictEqual(["bao-cao.pdf", "Ảnh: folder"]);
    },
  );

  it("takes the files of a drop that lists no items, as a test of an app may write it", () => {
    const { place, told } = pageOf();
    tell(place, "drop", { files: [PDF], types: ["Files"] });

    expect(told).toStrictEqual(["bao-cao.pdf"]);
  });

  it("stays over while the files go from one part of the element to another, though no event says where to", () => {
    const { inside, place, told } = pageOf();
    tell(place, "dragEnter");
    tell(inside, "dragEnter");
    tell(place, "dragLeave");

    expect(told).toStrictEqual(["over"]);

    tell(place, "dragEnter");
    tell(inside, "dragLeave");

    expect(told).toStrictEqual(["over"]);

    tell(place, "dragLeave");

    expect(told).toStrictEqual(["over", "away"]);
  });

  it("knows that the files left when the part they were over is gone, and told nothing", () => {
    const { beside, inside, told } = pageOf();
    tell(inside, "dragEnter");
    inside.remove();
    tell(beside, "dragOver");

    expect(told).toStrictEqual(["over", "away"]);
  });

  it("keeps the browser from opening a file dropped beside the element, and takes none there", () => {
    const { beside, told } = pageOf();

    expect(tell(beside, "dragOver")).toStrictEqual({
      answered: true,
      effect: "none",
    });
    expect(tell(beside, "drop").answered).toBe(true);
    expect(told).toStrictEqual([]);
  });

  it.each(["place", "beside"] as const)(
    "leaves to the page what is dragged and is no file, on the %s",
    (part: "beside" | "place") => {
      const page = pageOf();
      const text = { files: [], items: [], types: ["text/plain"] };

      expect(tell(page[part], "dragEnter", text).answered).toBe(false);
      expect(tell(page[part], "dragOver", text).answered).toBe(false);
      expect(tell(page[part], "drop", text).answered).toBe(false);
      expect(page.told).toStrictEqual([]);
    },
  );

  it("leaves a file input its files, inside the element and beside it, but one that is disabled", () => {
    const { beside, inside, told } = pageOf();
    for (const part of [beside, inside]) {
      const input = document.createElement("input");
      input.type = "file";
      part.append(input);

      expect(tell(input, "dragOver").answered).toBe(false);
      expect(tell(input, "drop").answered).toBe(false);

      input.disabled = true;

      expect(tell(input, "dragOver").answered).toBe(true);
    }

    expect(told).toStrictEqual(["over"]);
  });

  it("gives the files to the innermost of two places, and only that one is over", () => {
    const { inside, place, told } = pageOf();
    const inner = listen(inside);
    tell(place, "dragEnter");
    tell(inside, "dragEnter");
    tell(place, "dragLeave");
    tell(inside, "drop");

    expect(told).toStrictEqual(["over", "away"]);
    expect(inner.told).toStrictEqual(["over", "away", "bao-cao.pdf"]);
  });

  it.each<[string, boolean | undefined, readonly string[]]>([
    ["leaves", undefined, []],
    ["told to take them, takes", true, ["over", "away", "bao-cao.pdf"]],
  ])(
    "%s the files whose drag something inside the element prevented",
    (
      _does: string,
      takePrevented: boolean | undefined,
      expected: readonly string[],
    ) => {
      const { inside, told } = pageOf({ takePrevented });
      for (const type of ["dragover", "drop"]) {
        inside.addEventListener(type, prevent);
      }
      tell(inside, "dragOver");
      tell(inside, "drop");

      expect(told).toStrictEqual(expected);
    },
  );

  it("told to take what was prevented, still leaves their files to a place inside it and to a file input", () => {
    const { inside, place, told } = pageOf({ takePrevented: true });
    const inner = listen(inside);
    const input = document.createElement("input");
    input.type = "file";
    place.append(input);
    tell(inside, "drop");
    tell(input, "drop");

    expect(told).toStrictEqual([]);
    expect(inner.told).toStrictEqual(["bao-cao.pdf"]);
  });

  it("does nothing once it is stopped, and tells that the files are away", () => {
    const { beside, place, stop, told } = pageOf();
    tell(place, "dragEnter");
    stop();

    expect(tell(place, "dragOver").answered).toBe(false);
    expect(tell(place, "drop").answered).toBe(false);
    expect(tell(beside, "drop").answered).toBe(false);
    expect(told).toStrictEqual(["over", "away"]);
  });
});
