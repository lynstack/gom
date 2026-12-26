import { describe, expect, it } from "vitest";

import type { TabsOrientation, TabsPart } from "./tabs.ts";
import { tabsRecipe } from "./tabs.ts";

/** The classes of one part of a set of tabs, one by one, in `orientation`. */
function classesOf(
  part: TabsPart,
  orientation?: TabsOrientation,
): readonly string[] {
  return tabsRecipe({ orientation })[part].split(" ");
}

describe("the recipe of a set of tabs", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(tabsRecipe())).toStrictEqual([
      "root",
      "list",
      "trigger",
      "indicator",
      "content",
    ]);
  });

  it("puts the tabs in a row when nothing is chosen", () => {
    expect(tabsRecipe()).toStrictEqual(
      tabsRecipe({ orientation: "horizontal" }),
    );
  });

  it.each<[TabsOrientation, readonly string[]]>([
    ["horizontal", ["flex", "min-w-0", "gap-4", "flex-col"]],
    ["vertical", ["flex", "min-w-0", "gap-4", "flex-row"]],
  ])(
    "%s lays the list and the panel out as %j, 16 px apart and never wider than their place",
    (orientation: TabsOrientation, drawn: readonly string[]) => {
      expect(classesOf("root", orientation)).toStrictEqual([...drawn]);
    },
  );

  it("draws a row of tabs on one line over a rule in border, which scrolls sideways with no bar drawn, in an older WebKit either", () => {
    expect(classesOf("list", "horizontal")).toStrictEqual([
      "flex",
      "border-border",
      "overflow-x-auto",
      "border-b",
      "[scrollbar-width:none]",
      "[&::-webkit-scrollbar]:hidden",
    ]);
  });

  it("draws a column of tabs with a rule along its end edge, as wide as its tabs and no wider", () => {
    expect(classesOf("list", "vertical")).toStrictEqual([
      "flex",
      "border-border",
      "shrink-0",
      "flex-col",
      "border-e",
    ]);
  });

  it("makes a tab 40 px tall at least, and 44 px each way on a coarse pointer, with 12 px at each side and 8 px before an icon's word", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining([
        "min-h-10",
        "pointer-coarse:min-h-11",
        "pointer-coarse:min-w-11",
        "px-3",
        "py-2.5",
        "gap-2",
      ]),
    );
  });

  it("sets a tab's label at 14 px and weight 500, on one line", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining(["text-sm", "font-medium", "whitespace-nowrap"]),
    );
  });

  it("draws a tab in muted-foreground, and in foreground when a pointer is over it or it is selected, over 150 ms", () => {
    expect(
      classesOf("trigger").filter((name: string) =>
        /(?:^|:)text-(?!sm)|transition/u.test(name),
      ),
    ).toStrictEqual([
      "text-muted-foreground",
      "[transition:color_150ms]",
      "enabled:hover:text-foreground",
      "aria-selected:text-foreground",
    ]);
  });

  it.each<[TabsOrientation, readonly string[]]>([
    ["horizontal", ["inset-x-0", "bottom-0", "border-b-2"]],
    ["vertical", ["inset-y-0", "end-0", "border-e-2"]],
  ])(
    "%s draws the line of a tab 2 px in primary, in the page only while the tab is selected, with %j",
    (orientation: TabsOrientation, drawn: readonly string[]) => {
      expect(classesOf("indicator", orientation)).toStrictEqual([
        "absolute",
        "hidden",
        "border-primary",
        "in-aria-selected:block",
        ...drawn,
      ]);
      expect(classesOf("trigger", orientation)).toContain("relative");
    },
  );

  it("shows the focus ring inside a tab's edge, and around a panel", () => {
    expect(
      classesOf("trigger").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-2",
      "focus-visible:outline-ring",
    ]);
    expect(
      classesOf("content").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ]);
  });

  it("shows a disabled tab half as opaque, with no hand over it", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining([
        "cursor-pointer",
        "disabled:cursor-default",
        "disabled:opacity-50",
      ]),
    );
  });

  it.each<[TabsOrientation, readonly string[]]>([
    ["horizontal", ["min-w-0"]],
    ["vertical", ["min-w-0", "flex-1"]],
  ])(
    "%s gives the panel the room that is left, and sets no display on it, so that one that is hidden stays hidden: %j",
    (orientation: TabsOrientation, drawn: readonly string[]) => {
      const classes = classesOf("content", orientation);

      expect(
        classes.filter((name: string) => !/outline|rounded/u.test(name)),
      ).toStrictEqual([...drawn]);
      expect(
        classes.filter((name: string) =>
          /^(?:flex|grid|block|inline|contents)$/u.test(name),
        ),
      ).toStrictEqual([]);
    },
  );

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = tabsRecipe();
    const placed = tabsRecipe({ classNames: { root: "max-w-md" } });

    expect(placed.root).toBe(`${plain.root} max-w-md`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
