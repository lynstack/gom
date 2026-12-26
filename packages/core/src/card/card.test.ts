import { describe, expect, it } from "vitest";

import type { CardPadding, CardVariant } from "./card.ts";
import { cardRecipe } from "./card.ts";

/** What lights a card of `field`: a text area, or what has `contenteditable`, with the focus. */
const TYPING = "has-[:is(textarea,[contenteditable]):focus-visible]";

/** The classes of `cardRecipe(props)`, one by one. */
function classesOf(props: Parameters<typeof cardRecipe>[0]): readonly string[] {
  return cardRecipe(props).split(" ");
}

describe("the recipe of a card", () => {
  it("is plain, with 16 px of room, when nothing is chosen", () => {
    expect(cardRecipe()).toBe(cardRecipe({ padding: "md", variant: "plain" }));
  });

  it("is a surface in card with a corner of 16 px and an edge of 1 px", () => {
    expect(classesOf({})).toStrictEqual(
      expect.arrayContaining([
        "rounded-2xl",
        "border",
        "bg-card",
        "text-card-foreground",
      ]),
    );
  });

  it.each<[CardPadding, readonly string[]]>([
    ["md", ["p-4"]],
    ["sm", ["p-3"]],
    ["none", []],
  ])(
    "with padding %s its room is %j",
    (padding: CardPadding, room: readonly string[]) => {
      expect(
        classesOf({ padding }).filter((name: string) =>
          /^p[xytbse]?-/u.test(name),
        ),
      ).toStrictEqual(room);
    },
  );

  it.each<[CardVariant, string]>([
    ["plain", "border-border"],
    ["field", "border-input"],
  ])("%s has an edge in %s", (variant: CardVariant, edge: string) => {
    expect(
      classesOf({ variant }).filter((name: string) =>
        name.startsWith("border-"),
      ),
    ).toStrictEqual([edge]);
  });

  it("as a field, draws the ring on its edge while the text field it holds has the focus", () => {
    expect(
      classesOf({ variant: "field" }).filter((name: string) =>
        name.includes("outline"),
      ),
    ).toStrictEqual([
      `${TYPING}:outline-2`,
      `${TYPING}:-outline-offset-1`,
      `${TYPING}:outline-ring`,
    ]);
  });

  it("draws no ring when it is plain, whatever in it has the focus", () => {
    expect(
      classesOf({ variant: "plain" }).filter((name: string) =>
        /outline|has-|focus/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("clips nothing, breaks a word longer than its line, and may be narrower than its longest word", () => {
    const classes = classesOf({ variant: "field" });

    expect(
      classes.filter((name: string) => /overflow|truncate|clip/u.test(name)),
    ).toStrictEqual([]);
    expect(classes).toContain("wrap-break-word");
    expect(classes).toContain("min-w-0");
  });

  it("has no shadow, and nothing of it changes over time", () => {
    expect(
      classesOf({ variant: "field" }).filter((name: string) =>
        /shadow|transition|animate|duration/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("adds the caller's classes after its own", () => {
    expect(cardRecipe({ className: "grid gap-3" })).toBe(
      `${cardRecipe()} grid gap-3`,
    );
  });
});
