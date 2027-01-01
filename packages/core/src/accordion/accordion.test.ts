import type { AccordionPart, AccordionVariant } from "./accordion.ts";
import { describe, expect, it } from "vitest";
import { accordionRecipe } from "./accordion.ts";
import { switchRecipe } from "#src/switch/switch.ts";

/** The classes of one part of an accordion, one by one, in `variant`. */
function classesOf(
  part: AccordionPart,
  variant?: AccordionVariant,
): readonly string[] {
  return accordionRecipe({ variant })[part].split(" ");
}

describe("the recipe of an accordion", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(accordionRecipe())).toStrictEqual([
      "root",
      "item",
      "itemTrigger",
      "icon",
      "title",
      "detail",
      "itemIndicator",
      "itemContent",
      "body",
      "switchRow",
    ]);
  });

  it("is plain, with no detail, when nothing is chosen", () => {
    expect(accordionRecipe()).toStrictEqual(
      accordionRecipe({
        detailed: false,
        itemVariant: "neutral",
        variant: "plain",
      }),
    );
  });

  it("draws a line above and below plain rows, and a card of 16 px corners around the others, which it cuts", () => {
    expect(classesOf("root", "plain")).toStrictEqual([
      "border-y",
      "border-border",
    ]);
    expect(classesOf("root", "card")).toStrictEqual(
      expect.arrayContaining([
        "rounded-2xl",
        "border",
        "bg-card",
        "overflow-hidden",
      ]),
    );
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining(["border-t", "first:border-t-0"]),
    );
  });

  it("marks an item by a name, and no part that holds what an app puts in it as a plain group, which a control there would read: the line of a switch alone is one", () => {
    expect(classesOf("item")).toContain("group/accordion");
    expect(
      Object.entries(accordionRecipe({ variant: "card" }))
        .filter(([, classes]: readonly [string, string]) =>
          classes.split(" ").includes("group"),
        )
        .map(([part]: readonly [string, string]) => part),
    ).toStrictEqual(["switchRow"]);
  });

  it("makes a row 44 px tall at least, all of it the button, with its title at 14 px and weight 500", () => {
    expect(classesOf("itemTrigger")).toStrictEqual(
      expect.arrayContaining([
        "min-h-11",
        "w-full",
        "gap-3",
        "py-3",
        "text-sm",
        "font-medium",
        "text-start",
      ]),
    );
  });

  it.each<[AccordionVariant, readonly string[]]>([
    ["plain", ["hover:underline", "focus-visible:outline-offset-2"]],
    ["card", ["focus-visible:-outline-offset-2", "hover:bg-accent"]],
  ])(
    "%s shows a hovered row and the focus ring with %j",
    (variant: AccordionVariant, drawn: readonly string[]) => {
      expect(
        classesOf("itemTrigger", variant).filter((name: string) =>
          /^hover:|offset-2$/u.test(name),
        ),
      ).toStrictEqual([...drawn]);
      expect(classesOf("itemTrigger", variant)).toStrictEqual(
        expect.arrayContaining([
          "focus-visible:outline-2",
          "focus-visible:outline-ring",
        ]),
      );
    },
  );

  it.each<[AccordionVariant, readonly string[]]>([
    ["plain", ["hover:underline"]],
    ["card", ["hover:bg-destructive/10"]],
  ])(
    "%s draws the icon and the title of a destructive row in destructive, and a hovered one with %j, and leaves its detail and its arrow as they are",
    (variant: AccordionVariant, hovered: readonly string[]) => {
      const neutral = accordionRecipe({ variant });
      const row = accordionRecipe({ itemVariant: "destructive", variant });

      expect(row.icon).toBe("shrink-0 *:size-4 text-destructive");
      expect(neutral.icon).toBe("shrink-0 *:size-4 text-muted-foreground");
      expect(row.title.split(" ")).toContain("text-destructive");
      expect([row.detail, row.itemIndicator]).toStrictEqual([
        neutral.detail,
        neutral.itemIndicator,
      ]);
      expect(
        row.itemTrigger
          .split(" ")
          .filter((name: string) => name.startsWith("hover:")),
      ).toStrictEqual(hovered);
    },
  );

  it("shows a disabled row half as opaque, and it takes no pointer", () => {
    expect(classesOf("itemTrigger")).toStrictEqual(
      expect.arrayContaining([
        "disabled:pointer-events-none",
        "disabled:opacity-50",
      ]),
    );
  });

  it.each<[AccordionVariant, readonly string[]]>([
    ["plain", []],
    [
      "card",
      ["px-4", "[transition:background-color_150ms]", "hover:bg-accent"],
    ],
  ])(
    "%s makes the row of a switch the line of a switch, 44 px tall at least, with its icon level with the first line, and %j",
    (variant: AccordionVariant, own: readonly string[]) => {
      const line = switchRecipe().root.replace(" pointer-coarse:py-2.5", "");

      expect(accordionRecipe({ variant }).switchRow).toBe(
        [
          line,
          "min-h-11 py-2.5 *:data-[part=icon]:mt-1 *:data-[part=text]:flex-1",
          ...own,
        ].join(" "),
      );
    },
  );

  it("follows the corner of the card with the first row, and with the last while it is closed", () => {
    expect(
      classesOf("itemTrigger", "card").filter((name: string) =>
        name.includes("rounded"),
      ),
    ).toStrictEqual([
      "group-first/accordion:rounded-t-[15px]",
      "group-last/accordion:data-[state=closed]:rounded-b-[15px]",
    ]);
  });

  it.each<[boolean, readonly string[]]>([
    [false, ["min-w-0", "flex-1"]],
    [true, ["max-w-2/3", "shrink-0"]],
  ])(
    "with a detail %j gives the title its room with %j, and breaks a word too long for it",
    (detailed: boolean, drawn: readonly string[]) => {
      expect(accordionRecipe({ detailed }).title.split(" ")).toStrictEqual([
        "wrap-anywhere",
        ...drawn,
      ]);
    },
  );

  it("cuts a detail with an ellipsis, in muted-foreground at the end of the row", () => {
    expect(classesOf("detail")).toStrictEqual([
      "min-w-0",
      "flex-1",
      "truncate",
      "text-end",
      "font-normal",
      "text-muted-foreground",
    ]);
  });

  it("turns the arrow by the state of its own item, over 150 ms", () => {
    expect(classesOf("itemIndicator")).toStrictEqual(
      expect.arrayContaining([
        "[transition:rotate_150ms_ease-out]",
        "data-[state=open]:rotate-180",
      ]),
    );
  });

  it("animates the content while Ark UI says that it opens or closes, never while it is hidden, and cuts it only then", () => {
    expect(classesOf("itemContent")).toStrictEqual([
      "data-[state]:overflow-clip",
      "data-[state=open]:animate-accordion-in",
      "not-[[hidden]]:data-[state=closed]:animate-accordion-out",
    ]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = accordionRecipe();
    const placed = accordionRecipe({ classNames: { root: "max-w-md" } });

    expect(placed.root).toBe(`${plain.root} max-w-md`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
