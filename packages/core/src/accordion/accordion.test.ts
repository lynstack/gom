import type { AccordionPart, AccordionVariant } from "./accordion.ts";
import { describe, expect, it } from "vitest";
import { accordionRecipe } from "./accordion.ts";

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
    ]);
  });

  it("is plain, with no detail, when nothing is chosen", () => {
    expect(accordionRecipe()).toStrictEqual(
      accordionRecipe({ detailed: false, variant: "plain" }),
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

  it("marks an item by a name, never as a plain group, which a control that an app puts in it would read", () => {
    expect(classesOf("item")).toContain("group/accordion");
    expect(
      Object.values(accordionRecipe({ variant: "card" }))
        .flatMap((classes: string) => classes.split(" "))
        .filter((name: string) => name === "group"),
    ).toStrictEqual([]);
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
    ["card", ["hover:bg-accent", "focus-visible:-outline-offset-2"]],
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
