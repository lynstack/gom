import type { FileUploadPart, FileUploadRecipeProps } from "./file-upload.ts";
import { describe, expect, it } from "vitest";
import { fileUploadRecipe } from "./file-upload.ts";

/** The classes of one part of a file upload, one by one. */
function classesOf(
  part: FileUploadPart,
  options: FileUploadRecipeProps = {},
): readonly string[] {
  return fileUploadRecipe(options)[part].split(" ");
}

/** The parts whose classes `options` change. */
function changedBy(options: FileUploadRecipeProps): readonly string[] {
  const plain: Readonly<Record<string, string>> = fileUploadRecipe();
  return Object.entries(fileUploadRecipe(options))
    .filter(([part, own]: readonly [string, string]) => own !== plain[part])
    .map(([part]: readonly [string, string]) => part);
}

describe("the recipe of a file upload", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(fileUploadRecipe())).toStrictEqual([
      "root",
      "label",
      "dropzone",
      "hiddenInput",
      "edge",
      "icon",
      "arrow",
      "text",
      "trigger",
      "dropText",
      "helperText",
      "errorText",
      "itemGroup",
      "item",
      "itemPreview",
      "itemContent",
      "itemName",
      "itemNameStart",
      "itemNameEnd",
      "itemText",
      "itemIndicator",
      "itemDetail",
      "itemErrorText",
      "itemActions",
    ]);
  });

  it("draws the area as a column with a tile of 44 px", () => {
    expect(classesOf("dropzone")).toStrictEqual(
      expect.arrayContaining(["flex-col", "px-6", "py-7", "text-center"]),
    );
    expect(classesOf("icon")).toStrictEqual(
      expect.arrayContaining(["size-11", "rounded-xl"]),
    );
  });

  it("draws the area of the size sm as one row with a tile of 40 px", () => {
    expect(classesOf("dropzone", { size: "sm" })).toContain("p-3");
    expect(classesOf("dropzone", { size: "sm" })).not.toContain("flex-col");
    expect(classesOf("icon", { size: "sm" })).toStrictEqual(
      expect.arrayContaining(["size-10", "rounded-lg"]),
    );
    expect(changedBy({ size: "sm" })).toStrictEqual(["dropzone", "icon"]);
  });

  it("shows the focus ring around the area for the keyboard, 2 px wide and 2 px away", () => {
    expect(classesOf("dropzone")).toStrictEqual(
      expect.arrayContaining([
        "has-focus-visible:outline-2",
        "has-focus-visible:outline-offset-2",
        "has-focus-visible:outline-ring",
      ]),
    );
  });

  it("shows that files are dragged over it by its ground, its edge and its icon, whose arrow rises but with reduced motion", () => {
    expect(classesOf("dropzone")).toContain("data-dragging:bg-primary/10");
    expect(classesOf("edge")).toStrictEqual(
      expect.arrayContaining([
        "group-data-dragging:text-primary",
        "group-data-dragging:[stroke-dasharray:none]",
      ]),
    );
    expect(classesOf("icon")).toStrictEqual(
      expect.arrayContaining([
        "group-data-dragging:bg-primary",
        "group-data-dragging:text-primary-foreground",
      ]),
    );
    expect(classesOf("arrow")).toContain(
      "motion-safe:group-data-dragging:-translate-y-0.5",
    );
  });

  it("does not show the words to drop on a coarse pointer", () => {
    expect(classesOf("dropText")).toStrictEqual(["pointer-coarse:hidden"]);
  });

  it("draws the edge in input, and in destructive with an error", () => {
    expect(classesOf("edge")).toContain("text-input");
    expect(classesOf("edge", { invalid: true })).toContain("text-destructive");
    expect(changedBy({ invalid: true })).toStrictEqual(["edge"]);
  });

  it("dims the label and the area when disabled, and never the files", () => {
    expect(classesOf("label", { disabled: true })).toContain("opacity-50");
    expect(classesOf("dropzone", { disabled: true })).toStrictEqual(
      expect.arrayContaining(["opacity-50", "pointer-events-none"]),
    );
    expect(changedBy({ disabled: true })).toStrictEqual(["label", "dropzone"]);
  });

  it("hides the label from the eye alone, and nothing else", () => {
    expect(classesOf("label", { labelHidden: true })).toStrictEqual([
      "sr-only",
    ]);
    expect(changedBy({ labelHidden: true })).toStrictEqual(["label"]);
  });

  it("draws the preview of a file in destructive once it failed", () => {
    expect(classesOf("itemPreview")).toStrictEqual(
      expect.arrayContaining(["bg-muted", "text-muted-foreground"]),
    );
    expect(classesOf("itemPreview", { failed: true })).toStrictEqual(
      expect.arrayContaining(["bg-destructive/10", "text-destructive"]),
    );
    expect(changedBy({ failed: true })).toStrictEqual(["itemPreview"]);
  });

  it("cuts the start of a name and never its end, on one line, and leaves both out of a copy", () => {
    expect(classesOf("itemName")).toContain("whitespace-pre");
    expect(classesOf("itemNameStart")).toStrictEqual([
      "truncate",
      "select-none",
    ]);
    expect(classesOf("itemNameEnd")).toStrictEqual(["shrink-0", "select-none"]);
  });

  it("draws no card around a list that holds no file", () => {
    expect(classesOf("itemGroup")).toContain("empty:hidden");
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = fileUploadRecipe();
    const placed = fileUploadRecipe({ classNames: { root: "max-w-80" } });

    expect(placed.root).toBe(`${plain.root} max-w-80`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
