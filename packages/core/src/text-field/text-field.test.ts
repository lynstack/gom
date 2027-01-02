import { describe, expect, it } from "vitest";

import type { TextFieldPart } from "./text-field.ts";
import { textFieldRecipe } from "./text-field.ts";

/** The classes of one part of a text field, one by one. */
function classesOf(part: TextFieldPart): readonly string[] {
  return textFieldRecipe()[part].split(" ");
}

/** The classes of `classes` that set the padding above and under. */
function paddingOf(classes: string): readonly string[] {
  return classes.split(" ").filter((name: string) => /(?:^|:)py-/u.test(name));
}

describe("the recipe of a text field", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(textFieldRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "control",
      "icon",
      "prefix",
      "input",
      "suffix",
      "actions",
      "errorText",
    ]);
  });

  it("draws the input on card with an edge in input, its text in foreground and its placeholder in muted-foreground", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "border",
        "border-input",
        "bg-card",
        "text-foreground",
        "placeholder:text-muted-foreground",
      ]),
    );
  });

  it("makes the input 40 px tall by its line and its padding, with a corner of 12 px", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "rounded-lg",
        "px-3",
        "py-1.75",
        "text-sm/6",
        "font-normal",
      ]),
    );
  });

  it("gives the input no height, which would cut the upper mark of a capital with stacked accents", () => {
    expect(
      classesOf("input").filter((name: string) =>
        /(?:^|:)(?:h|min-h|max-h|size)-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("cuts the placeholder at its sides alone, so that a mark above its letters is whole", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "placeholder:overflow-x-clip",
        "placeholder:overflow-y-visible",
      ]),
    );
  });

  it("makes the input 44 px tall with text of 16 px on a coarse pointer", () => {
    expect(classesOf("input")).toContain("pointer-coarse:text-base/7");
  });

  it("ends a value too long for the input in an ellipsis", () => {
    expect(classesOf("input")).toContain("text-ellipsis");
  });

  it("shows the focus ring on the input's edge, 2 px wide, 1 px over it and 1 px outside", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "focus-visible:outline-2",
        "focus-visible:-outline-offset-1",
        "focus-visible:outline-ring",
      ]),
    );
  });

  it("draws the edge of an invalid input in destructive, over 150 ms, and the error in destructive", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "aria-invalid:border-destructive",
        "[transition:border-color_150ms]",
      ]),
    );
    expect(classesOf("errorText")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-destructive",
    ]);
  });

  it("sets the label at weight 500 and the description at 400 in muted-foreground, both at 14 px", () => {
    expect(classesOf("root")).toContain("text-sm");
    expect(classesOf("label")).toStrictEqual(["font-medium", "wrap-anywhere"]);
    expect(classesOf("helperText")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-muted-foreground",
    ]);
  });

  it.each<[TextFieldPart]>([["label"], ["helperText"], ["errorText"]])(
    "breaks a word of its %s that is too long for its line, so that it is never wider than its place",
    (part: TextFieldPart) => {
      expect(classesOf(part)).toContain("wrap-anywhere");
    },
  );

  it("puts 2 px between the label and the description, and 6 px between the words and the input", () => {
    expect(classesOf("text")).toStrictEqual(["flex", "flex-col", "gap-0.5"]);
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining(["flex", "flex-col", "gap-1.5"]),
    );
  });

  it("dims the whole field when its input is disabled, and not for a button beside it that is", () => {
    const affixed = textFieldRecipe({ affixed: true }).root.split(" ");

    expect(classesOf("root")).toContain("has-disabled:opacity-50");
    expect(affixed).toContain("has-[input:disabled]:opacity-50");
    expect(affixed).not.toContain("has-disabled:opacity-50");
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = textFieldRecipe();
    const hidden = textFieldRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it("shows its label when nothing is said", () => {
    expect(textFieldRecipe()).toStrictEqual(
      textFieldRecipe({ labelHidden: false }),
    );
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = textFieldRecipe();
    const placed = textFieldRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });

  it("compact, makes the input 36 px tall by its line and its padding, with a corner of 10 px, 44 px on a coarse pointer, and changes nothing else", () => {
    const compact = textFieldRecipe({ size: "compact" });
    const plain = textFieldRecipe();

    expect(compact.input.split(" ")).toStrictEqual(
      expect.arrayContaining([
        "rounded-md",
        "py-1.25",
        "text-sm/6",
        "pointer-coarse:py-1.75",
        "pointer-coarse:text-base/7",
      ]),
    );
    expect({ ...compact, input: plain.input }).toStrictEqual(plain);
  });

  it("is 40 px tall when nothing is said", () => {
    expect(textFieldRecipe()).toStrictEqual(textFieldRecipe({ size: "md" }));
  });

  it("affixed, moves the edge, the ground and the corner from the input to the box, which shows the input's focus and its error", () => {
    const plain = textFieldRecipe();
    const affixed = textFieldRecipe({ affixed: true });
    const box = affixed.control.split(" ");
    const input = affixed.input.split(" ");

    expect(box).toStrictEqual(
      expect.arrayContaining([
        "border",
        "border-input",
        "bg-card",
        "rounded-lg",
        "has-[input:focus-visible]:outline-2",
        "has-aria-invalid:border-destructive",
      ]),
    );
    expect(input).not.toContain("border");
    expect(input).not.toContain("bg-card");
    expect(input).toContain("outline-none");
    expect({
      ...affixed,
      control: plain.control,
      input: plain.input,
      root: plain.root,
    }).toStrictEqual(plain);
  });

  it.each(["compact", "md"] as const)(
    "affixed and %s, is as tall as the field that is not: the same padding above and under the same line",
    (size: "compact" | "md") => {
      const plain = textFieldRecipe({ size }).input;
      const affixed = textFieldRecipe({ affixed: true, size });

      expect(paddingOf(affixed.input)).toStrictEqual(paddingOf(plain));
      expect(affixed.control.split(" ")).toStrictEqual(
        expect.arrayContaining(
          plain
            .split(" ")
            .filter((name: string) => /(?:text-.+\/|^rounded)/u.test(name)),
        ),
      );
    },
  );

  it("keeps 8 px after an icon, 6 px after a prefix, and none after one that what is typed goes on from", () => {
    expect(classesOf("icon")).toContain("pe-2");
    expect(classesOf("prefix")).toContain("not-data-joined:pe-1.5");
  });

  it("lets a press on what is only read through to the box", () => {
    for (const part of ["icon", "prefix", "suffix"] as const) {
      expect(classesOf(part)).toContain("pointer-events-none");
    }

    expect(classesOf("actions")).not.toContain("pointer-events-none");
  });
});
