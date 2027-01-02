import { describe, expect, it } from "vitest";
import type { NumberFieldPart } from "./number-field.ts";
import { numberFieldRecipe } from "./number-field.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a number field, one by one. */
function classesOf(part: NumberFieldPart): readonly string[] {
  return numberFieldRecipe()[part].split(" ");
}

describe("the recipe of a number field", () => {
  it.each(["compact", "md"] as const)(
    "is that of a text field with something beside its input, in %s, but for the width of its digits and its two buttons",
    (size: "compact" | "md") => {
      const { decrementTrigger, incrementTrigger, ...field } =
        numberFieldRecipe({ size });
      const text = textFieldRecipe({ affixed: true, size });

      expect(decrementTrigger).toBe(incrementTrigger);
      expect({
        ...field,
        input: field.input
          .split(" ")
          .filter((name: string) => name !== "tabular-nums")
          .toSorted(),
      }).toStrictEqual({ ...text, input: text.input.split(" ").toSorted() });
      expect(field.input.split(" ")).toContain("tabular-nums");
    },
  );

  it("makes its buttons as tall as the box lets them be: 32 px, 28 in compact, and 44 on a coarse pointer", () => {
    expect(classesOf("incrementTrigger")).toStrictEqual(
      expect.arrayContaining(["size-8", "pointer-coarse:size-11"]),
    );
    expect(
      numberFieldRecipe({ size: "compact" }).incrementTrigger.split(" "),
    ).toStrictEqual(
      expect.arrayContaining(["size-7", "pointer-coarse:size-11"]),
    );
  });

  it("dims a button whose number has no step left, and none for a field that is disabled, which dims as a whole", () => {
    expect(classesOf("incrementTrigger")).toContain("data-ended:opacity-50");
    expect(classesOf("incrementTrigger")).not.toContain("disabled:opacity-50");
    expect(classesOf("root")).toContain("has-[input:disabled]:opacity-50");
  });
});
