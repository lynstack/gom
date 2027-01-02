import { describe, expect, it } from "vitest";

import { copyButtonRecipe } from "./copy-button.ts";

/** The classes of what shows an icon and its words, one by one. */
function indicator(
  options?: Parameters<typeof copyButtonRecipe>[0],
): readonly string[] {
  return copyButtonRecipe(options).indicator.split(" ");
}

/** The classes that size its icon. */
function iconSizes(
  options: Parameters<typeof copyButtonRecipe>[0],
): readonly string[] {
  return indicator(options).filter((name: string) =>
    name.startsWith("*:size-"),
  );
}

describe("the recipe of a copy button", () => {
  it("stands what it may show one over the other, and keeps the room of what is hidden", () => {
    expect(copyButtonRecipe().content.split(" ")).toContain("grid");
    expect(indicator()).toStrictEqual(
      expect.arrayContaining([
        "col-start-1",
        "row-start-1",
        "data-hidden:invisible",
      ]),
    );
  });

  it.each([
    ["xs", "*:size-3.5", "*:size-3.5"],
    ["sm", "*:size-4", "*:size-4"],
    ["compact", "*:size-4", "*:size-4"],
    ["md", "*:size-4", "*:size-5"],
    ["lg", "*:size-4", "*:size-5"],
  ] as const)(
    "sizes its icon as a button of %s does, %s with words and %s alone",
    (
      size: "compact" | "lg" | "md" | "sm" | "xs",
      worded: string,
      alone: string,
    ) => {
      expect(iconSizes({ size })).toStrictEqual([worded]);
      expect(iconSizes({ labelHidden: true, size })).toStrictEqual([alone]);
    },
  );
});
