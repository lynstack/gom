import type { FileHandlers, FileRules, RejectedFile } from "./file-rules.ts";
import { describe, expect, it, vi } from "vitest";
import { tellFiles } from "./file-rules.ts";

/** A file named `name`, of `type` and of `size` bytes. */
function file(name: string, type = "", size = 1): File {
  return new File(["x".repeat(size)], name, { type });
}

/** What is told of `files` by `rules`: each call in its order, with the names of its files. */
function told(
  files: readonly Readonly<File>[],
  rules: FileRules,
  folders: readonly string[] = [],
): readonly (readonly string[])[] {
  const calls: (readonly string[])[] = [];
  tellFiles(
    files.map((one: Readonly<File>) => ({
      file: one,
      folder: folders.includes(one.name),
    })),
    {
      ...rules,
      onFilesReject: (rejected: readonly RejectedFile[]): void => {
        calls.push([
          "reject",
          ...rejected.map(
            (one: RejectedFile) => `${one.file.name}: ${one.reason}`,
          ),
        ]);
      },
      onFilesSelect: (selected: readonly Readonly<File>[]): void => {
        calls.push([
          "select",
          ...selected.map((one: Readonly<File>) => one.name),
        ]);
      },
    },
  );
  return calls;
}

describe(tellFiles, () => {
  it.each<[string, string, Readonly<File>]>([
    ["an extension", ".pdf", file("báo cáo.pdf")],
    ["an extension in capitals", ".pdf", file("BAO-CAO.PDF")],
    ["an accept in capitals", ".PDF", file("bao-cao.pdf")],
    ["a MIME type", "application/pdf", file("a", "application/pdf")],
    ["a family of types", "image/*", file("anh", "image/webp")],
    ["the second of two", ".pdf, image/*", file("a.png", "image/png")],
    ["every type", "*/*", file("a.la")],
    ["an accept with no words", " , ", file("a.la")],
  ])(
    "takes a file by %s",
    (_name: string, accept: string, one: Readonly<File>) => {
      expect(told([one], { accept })).toStrictEqual([["select", one.name]]);
    },
  );

  it.each<[string, string, Readonly<File>]>([
    ["another extension", ".pdf", file("anh.png", "image/png")],
    ["an extension inside the name", ".pdf", file("a.pdf.exe")],
    ["the word of an extension with no dot", ".pdf", file("pdf")],
    ["another MIME type", "application/pdf", file("a.pdf", "text/plain")],
    ["a family that starts alike", "image/*", file("a", "imagery/png")],
    ["a type that the system does not know", "image/*", file("a.heic")],
  ])(
    "refuses, for its type, %s",
    (_name: string, accept: string, one: Readonly<File>) => {
      expect(told([one], { accept })).toStrictEqual([
        ["reject", `${one.name}: type`],
      ]);
    },
  );

  it("takes a file of the largest size, and refuses one of a byte more", () => {
    expect(
      told([file("vua.txt", "", 10), file("lon.txt", "", 11)], {
        maxSize: 10,
        multiple: true,
      }),
    ).toStrictEqual([
      ["select", "vua.txt"],
      ["reject", "lon.txt: size"],
    ]);
  });

  it("takes everything with no rule, an empty file too", () => {
    expect(
      told([file("a", "", 0), file("b.la")], { multiple: true }),
    ).toStrictEqual([["select", "a", "b.la"]]);
  });

  it("takes the first good file where it takes one, and says why of each other", () => {
    expect(
      told([file("a.png"), file("b.pdf"), file("c.pdf"), file("d.png")], {
        accept: ".pdf",
      }),
    ).toStrictEqual([
      ["select", "b.pdf"],
      ["reject", "a.png: type", "c.pdf: count", "d.png: type"],
    ]);
  });

  it("refuses a folder as a folder, whatever its name, and takes the file after it", () => {
    expect(
      told([file("anh.pdf"), file("b.pdf")], { accept: ".pdf" }, ["anh.pdf"]),
    ).toStrictEqual([
      ["select", "b.pdf"],
      ["reject", "anh.pdf: folder"],
    ]);
  });

  it("calls nothing for no file", () => {
    const onFilesReject = vi.fn<FileHandlers["onFilesReject"]>();
    const onFilesSelect = vi.fn<FileHandlers["onFilesSelect"]>();
    tellFiles([], { onFilesReject, onFilesSelect });

    expect(onFilesReject).not.toHaveBeenCalled();
    expect(onFilesSelect).not.toHaveBeenCalled();
  });
});
