import { describe, expect, it } from "vitest";

import type { PasswordFieldPart } from "./password-field.ts";
import { passwordFieldRecipe } from "./password-field.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a password field, one by one. */
function classesOf(part: PasswordFieldPart): readonly string[] {
  return passwordFieldRecipe()[part].split(" ");
}

/** What the input wears for the button in it: its width, which a column gives a text field, the room at its end, and Edge's own button hidden. */
const FOR_THE_BUTTON = new Set([
  "w-full",
  "ps-3",
  "pe-11",
  "[&::-ms-reveal]:hidden",
]);

describe("the recipe of a password field", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(passwordFieldRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "control",
      "input",
      "visibilityTrigger",
      "indicator",
      "errorText",
    ]);
  });

  it.each(["root", "text", "label", "helperText", "errorText"] as const)(
    "draws its %s as a text field draws its own, with its label shown and hidden",
    (part: "helperText" | "errorText" | "label" | "root" | "text") => {
      expect(passwordFieldRecipe()[part]).toBe(textFieldRecipe()[part]);
      expect(passwordFieldRecipe({ labelHidden: true })[part]).toBe(
        textFieldRecipe({ labelHidden: true })[part],
      );
    },
  );

  it("draws its input as a text field draws its own, but for the room of the button", () => {
    expect(
      classesOf("input").filter((name: string) => !FOR_THE_BUTTON.has(name)),
    ).toStrictEqual(
      textFieldRecipe()
        .input.split(" ")
        .filter((name: string) => name !== "px-3"),
    );
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([...FOR_THE_BUTTON]),
    );
  });

  it("stands the button in the end of the input, 32 px wide and 4 px from its edges, and 44 px wide on a coarse pointer", () => {
    expect(classesOf("control")).toStrictEqual(["relative"]);
    expect(classesOf("visibilityTrigger")).toStrictEqual(
      expect.arrayContaining([
        "absolute",
        "inset-y-1",
        "end-1",
        "w-8",
        "pointer-coarse:inset-y-0",
        "pointer-coarse:end-0",
        "pointer-coarse:w-11",
      ]),
    );
  });

  it("dims the button once, with the whole field, and not again by itself", () => {
    expect(classesOf("root")).toContain("has-disabled:opacity-50");
    expect(
      classesOf("visibilityTrigger").filter((name: string) =>
        name.includes("opacity"),
      ),
    ).toStrictEqual([]);
  });

  it("adds the app's classes to the part they are for", () => {
    const classes = passwordFieldRecipe({ classNames: { root: "max-w-80" } });

    expect(classes.root.split(" ")).toContain("max-w-80");
    expect(classes.input).toBe(passwordFieldRecipe().input);
  });
});
