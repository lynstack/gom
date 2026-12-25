import { describe, expect, it } from "vitest";

import type { ToolbarOverflow } from "./toolbar.ts";
import { toolbarRecipe } from "./toolbar.ts";

/** The classes of the part `part` of `toolbarRecipe(props)`, one by one. */
function classesOf(
  part: "root" | "separator",
  props?: Parameters<typeof toolbarRecipe>[0],
): readonly string[] {
  return toolbarRecipe(props)[part].split(" ");
}

describe("the recipe of a toolbar", () => {
  it("wraps when nothing is chosen", () => {
    expect(toolbarRecipe()).toStrictEqual(toolbarRecipe({ overflow: "wrap" }));
  });

  it("is a row of tools 4 px apart, each in the middle of its height, and never wider than its place", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining(["flex", "items-center", "gap-1", "min-w-0"]),
    );
  });

  it("has no fill and no edge of its own", () => {
    expect(
      classesOf("root").filter((name: string) =>
        /^(?:bg|border|rounded|shadow)/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("wrapped, lets the tools that do not fit go on in a second line, and cuts nothing", () => {
    const classes = classesOf("root", { overflow: "wrap" });

    expect(classes).toContain("flex-wrap");
    expect(
      classes.filter((name: string) => name.startsWith("overflow-")),
    ).toStrictEqual([]);
  });

  it("scrolled, is one line that scrolls sideways with no bar, in a WebKit that lacks scrollbar-width too, wraps no word, and keeps 4 px around its tools for their ring", () => {
    const classes = classesOf("root", { overflow: "scroll" });

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "overflow-x-auto",
        "[scrollbar-width:none]",
        "[&::-webkit-scrollbar]:hidden",
        "whitespace-nowrap",
        "p-1",
      ]),
    );
    expect(classes).not.toContain("flex-wrap");
  });

  it.each<ToolbarOverflow>(["wrap", "scroll"])(
    "%s, has a line 20 px tall, an edge in border at its start alone, 4 px from the gap on each side, which never shrinks",
    (overflow: ToolbarOverflow) => {
      expect(classesOf("separator", { overflow })).toStrictEqual([
        "mx-1",
        "h-5",
        "shrink-0",
        "border-s",
        "border-t-0",
        "border-border",
      ]);
    },
  );

  it("adds the caller's classes to a part after its own", () => {
    expect(toolbarRecipe({ classNames: { root: "ms-auto" } }).root).toBe(
      `${toolbarRecipe().root} ms-auto`,
    );
  });
});
