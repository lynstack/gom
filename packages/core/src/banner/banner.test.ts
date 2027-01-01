import { describe, expect, it } from "vitest";

import type { BannerLayout, BannerPart, BannerVariant } from "./banner.ts";
import { badgeRecipe } from "#src/badge/badge.ts";
import { bannerRecipe } from "./banner.ts";
import { dialogRecipe } from "#src/dialog/dialog.ts";

const VARIANTS = ["neutral", "success", "warning", "destructive"] as const;

/** The classes of one part of a banner, one by one. */
function classesOf(
  part: BannerPart,
  props: Parameters<typeof bannerRecipe>[0] = {},
): readonly string[] {
  return bannerRecipe(props)[part].split(" ");
}

/** The classes of `classes` that set a fill or a color of text. */
function colorsOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) => /^(?:bg|text)-/u.test(name));
}

/** The classes of `classes` that set a fill, a color of text or the color of an edge. */
function tonesOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) =>
    /^(?:bg|text|border)-[a-z]+(?:-[a-z]+)?(?:\/\d+)?$/u.test(name),
  );
}

/** The classes of `classes` that draw a button that closes under the pointer, with the focus and under a press, and its edge. */
function pressedOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) =>
    /^(?:hover|focus-visible|motion-safe):|^\[transition|^border/u.test(name),
  );
}

describe("the recipe of a banner", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(bannerRecipe())).toStrictEqual([
      "root",
      "indicator",
      "body",
      "words",
      "title",
      "message",
      "action",
      "closeTrigger",
      "icon",
    ]);
  });

  it("is a neutral box when nothing is chosen", () => {
    expect(bannerRecipe()).toStrictEqual(
      bannerRecipe({ layout: "box", variant: "neutral" }),
    );
  });

  it.each<[BannerVariant, readonly string[]]>([
    ["neutral", ["text-sm", "text-foreground"]],
    ["success", ["text-sm", "bg-success", "text-success-foreground"]],
    ["warning", ["text-sm", "bg-warning", "text-warning-foreground"]],
    ["destructive", ["text-sm", "bg-destructive/10", "text-destructive"]],
  ])(
    "a box that is %s is drawn with %j",
    (variant: BannerVariant, drawn: readonly string[]) => {
      expect(colorsOf(classesOf("root", { variant }))).toStrictEqual(drawn);
    },
  );

  it.each(VARIANTS)(
    "%s has the colors and the edge that a badge of that variant has",
    (variant: BannerVariant) => {
      expect(
        tonesOf(classesOf("root", { variant })).filter(
          (name: string) => !["text-sm", "border-b"].includes(name),
        ),
      ).toStrictEqual(
        tonesOf(badgeRecipe({ variant }).split(" ")).filter(
          (name: string) => name !== "text-xs/4.5",
        ),
      );
    },
  );

  it.each<[BannerVariant, readonly string[]]>([
    ["neutral", ["text-sm", "text-foreground", "bg-muted"]],
    ["success", ["text-sm", "bg-success", "text-success-foreground"]],
    ["warning", ["text-sm", "bg-warning", "text-warning-foreground"]],
    ["destructive", ["text-sm", "bg-destructive/10", "text-destructive"]],
  ])(
    "a strip that is %s is drawn with %j: neutral alone gains a fill, in muted",
    (variant: BannerVariant, drawn: readonly string[]) => {
      expect(
        colorsOf(classesOf("root", { layout: "strip", variant })),
      ).toStrictEqual(drawn);
    },
  );

  it("gives a neutral box alone an edge that is seen, and the others one that forced colors draws", () => {
    const edges = VARIANTS.map((variant: BannerVariant) =>
      classesOf("root", { variant }).filter((name: string) =>
        /^border-[a-z]{3,}/u.test(name),
      ),
    );

    expect(edges).toStrictEqual([
      ["border-border"],
      ["border-transparent"],
      ["border-transparent"],
      ["border-transparent"],
    ]);
  });

  it("gives a strip of every variant a line under it that is seen, in border", () => {
    const edges = VARIANTS.map((variant: BannerVariant) =>
      classesOf("root", { layout: "strip", variant }).filter((name: string) =>
        /^border-[a-z]{3,}/u.test(name),
      ),
    );

    expect(edges).toStrictEqual(VARIANTS.map(() => ["border-border"]));
  });

  it("stands the content of a strip in the page's column, whose width a variable gives, 16 px from its edges at least", () => {
    expect(
      classesOf("root", { layout: "strip" }).filter((name: string) =>
        name.startsWith("px-"),
      ),
    ).toStrictEqual([
      "px-[max(1rem,calc(50%-var(--banner-column,100%)/2+1rem))]",
    ]);
  });

  it.each<[BannerLayout, readonly string[]]>([
    ["box", ["rounded-xl", "border"]],
    ["strip", ["border-b"]],
  ])(
    "a %s has %j: an edge all round and a corner of 14 px, or an edge under it and no corner",
    (layout: BannerLayout, shape: readonly string[]) => {
      expect(
        classesOf("root", { layout }).filter((name: string) =>
          /^(?:rounded|border(?:-[a-z])?$)/u.test(name),
        ),
      ).toStrictEqual(shape);
    },
  );

  it("has 12 px of room above and below and 16 px at each side, and text of 14 px, in three columns 12 px apart", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "grid",
        "grid-cols-[auto_minmax(0,1fr)_auto]",
        "items-start",
        "gap-x-3",
        "px-4",
        "py-3",
        "text-sm",
      ]),
    );
  });

  it("has no shadow: a banner does not float", () => {
    expect(
      classesOf("root").filter((name: string) => name.startsWith("shadow")),
    ).toStrictEqual([]);
  });

  it("asks its own width, and not the screen's, for where the action stands", () => {
    expect(classesOf("root")).toContain("@container");
    expect(classesOf("body")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "gap-3",
      "@md:flex-row",
      "@md:gap-4",
    ]);
    expect(
      Object.values(bannerRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) => /^(?:sm|md|lg|xl|2xl):/u.test(name)),
    ).toStrictEqual([]);
  });

  it("sets the actions 8 px apart in a row that wraps, which at the end of the line starts from its end, takes half of it at most, and takes back what a button is taller than the line", () => {
    expect(classesOf("action")).toStrictEqual([
      "flex",
      "shrink-0",
      "flex-wrap",
      "gap-2",
      "self-start",
      "@md:max-w-1/2",
      "@md:justify-end",
      "@md:-my-1.5",
      "pointer-coarse:@md:-my-3",
    ]);
  });

  it("draws the sign at 20 px, a smaller icon at its middle, quieter than the words on neutral alone", () => {
    const sign = ["grid", "size-5", "shrink-0", "place-items-center"];

    expect(
      VARIANTS.map((variant: BannerVariant) =>
        classesOf("indicator", { variant }),
      ),
    ).toStrictEqual([[...sign, "text-muted-foreground"], sign, sign, sign]);
  });

  it("puts the message 2 px under the title, at weight 600 over weight 400, and breaks a word longer than its line", () => {
    expect(classesOf("words")).toStrictEqual(
      expect.arrayContaining([
        "flex-col",
        "gap-0.5",
        "min-w-0",
        "wrap-break-word",
        "@md:flex-1",
      ]),
    );
    expect(classesOf("title")).toStrictEqual(["font-semibold"]);
    expect(classesOf("message")).toStrictEqual(["font-normal"]);
  });

  it("makes the button that closes a square of 32 px with a corner of 10 px, 8 px from the end, in the color of the words", () => {
    const close = classesOf("closeTrigger");

    expect(close).toStrictEqual(
      expect.arrayContaining(["size-8", "rounded-md", "-my-1.5", "-me-2"]),
    );
    expect(
      close.filter((name: string) => name.startsWith("text-")),
    ).toStrictEqual([]);
    expect(classesOf("icon")).toStrictEqual(["size-4"]);
  });

  it("makes it 44 px on a coarse pointer, 4 px from the end, as tall as a banner of one line", () => {
    expect(
      classesOf("closeTrigger").filter((name: string) =>
        name.startsWith("pointer-coarse:"),
      ),
    ).toStrictEqual([
      "pointer-coarse:size-11",
      "pointer-coarse:-my-3",
      "pointer-coarse:-ms-1",
      "pointer-coarse:-me-3",
    ]);
  });

  it("gives the button that closes what a dialog's has under the pointer, with the focus and under a press", () => {
    expect(pressedOf(classesOf("closeTrigger"))).toStrictEqual(
      pressedOf(dialogRecipe().closeTrigger.split(" ")),
    );
    expect(pressedOf(classesOf("closeTrigger"))).toHaveLength(9);
  });

  it("adds the caller's classes to a part after its own", () => {
    const classes = bannerRecipe({ classNames: { root: "mb-4" } });

    expect(classes.root).toBe(`${bannerRecipe().root} mb-4`);
    expect(classes.body).toBe(bannerRecipe().body);
  });
});
