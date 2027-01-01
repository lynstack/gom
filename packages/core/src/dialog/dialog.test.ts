import { describe, expect, it } from "vitest";

import type { DialogPart, DialogSize } from "./dialog.ts";
import { dialogRecipe } from "./dialog.ts";

/** The classes of one part of a dialog, one by one. */
function classesOf(part: DialogPart): readonly string[] {
  return dialogRecipe()[part].split(" ");
}

describe("the recipe of a dialog", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(dialogRecipe())).toStrictEqual([
      "backdrop",
      "positioner",
      "content",
      "header",
      "heading",
      "title",
      "description",
      "closeTrigger",
      "icon",
      "body",
      "footer",
    ]);
  });

  it("covers the screen with the scrim and with what places the window, on the layer of what floats", () => {
    expect(classesOf("backdrop")).toStrictEqual(
      expect.arrayContaining([
        "fixed",
        "inset-0",
        "z-(--z-overlay)",
        "bg-scrim",
      ]),
    );
    expect(classesOf("positioner")).toStrictEqual([
      "fixed",
      "inset-0",
      "z-(--z-overlay)",
      "flex",
      "items-center",
      "justify-center",
      "p-4",
    ]);
  });

  it("draws the window on popover with an edge in border and a shadow, as wide as its place and never taller, with a corner of 20 px", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "bg-popover",
        "text-popover-foreground",
        "border",
        "border-border",
        "shadow-modal",
        "w-full",
        "max-h-full",
        "rounded-3xl",
      ]),
    );
  });

  it.each([
    ["sm", "max-w-sm"],
    ["md", "max-w-md"],
    ["lg", "max-w-160"],
  ] as const)(
    "%s makes the window %s, and sets no other width at most",
    (size: DialogSize, width: string) => {
      const widths = dialogRecipe({ size })
        .content.split(" ")
        .filter((name: string) => name.startsWith("max-w-"));

      expect(widths).toStrictEqual([width]);
    },
  );

  it("is md when no size is given", () => {
    expect(dialogRecipe()).toStrictEqual(dialogRecipe({ size: "md" }));
  });

  it("gives a size's classes to the window alone", () => {
    const md = dialogRecipe({ size: "md" });
    const lg = dialogRecipe({ size: "lg" });

    expect({ ...lg, content: md.content }).toStrictEqual(md);
  });

  it("lets the scrim and the window appear and leave by their state, each with its own animation", () => {
    expect(
      [...classesOf("backdrop"), ...classesOf("content")].filter(
        (name: string) => name.includes("animate-"),
      ),
    ).toStrictEqual([
      "data-[state=closed]:animate-dialog-scrim-out",
      "data-[state=open]:animate-dialog-scrim-in",
      "data-[state=closed]:animate-dialog-out",
      "data-[state=open]:animate-dialog-in",
    ]);
  });

  it("sets the title at 18 px and weight 600, and the description in muted-foreground", () => {
    expect(classesOf("title")).toStrictEqual(["text-lg", "font-semibold"]);
    expect(classesOf("description")).toStrictEqual([
      "mt-1",
      "text-muted-foreground",
    ]);
    expect(classesOf("content")).toContain("text-sm");
  });

  it("keeps the title line and the actions while the body scrolls", () => {
    expect(classesOf("header")).toContain("shrink-0");
    expect(classesOf("footer")).toContain("shrink-0");
    expect(classesOf("body")).toStrictEqual(
      expect.arrayContaining(["min-h-0", "flex-1", "overflow-y-auto"]),
    );
  });

  it("puts the title 20 px from the start and the button 12 px from the top and the end, by the direction of the text", () => {
    expect(classesOf("header")).toStrictEqual(
      expect.arrayContaining(["ps-5", "pe-3", "pt-3"]),
    );
  });

  it("draws the button that closes as a ghost button of 40 px, and 44 px on a coarse pointer, with the focus ring", () => {
    expect(classesOf("closeTrigger")).toStrictEqual(
      expect.arrayContaining([
        "size-10",
        "rounded-lg",
        "text-muted-foreground",
        "hover:bg-accent",
        "hover:text-accent-foreground",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-2",
        "focus-visible:outline-ring",
        "motion-safe:active:scale-97",
        "pointer-coarse:size-11",
      ]),
    );
    expect(classesOf("icon")).toStrictEqual(["size-5"]);
  });

  it("shows the ring inside the edge of a body that takes the focus", () => {
    expect(classesOf("body")).toStrictEqual(
      expect.arrayContaining([
        "focus-visible:outline-2",
        "focus-visible:-outline-offset-2",
        "focus-visible:outline-ring",
      ]),
    );
  });

  it("ends the actions' row, lets them wrap, and gives the last part 20 px under it", () => {
    expect(classesOf("footer")).toStrictEqual(
      expect.arrayContaining(["justify-end", "flex-wrap", "gap-2", "pb-5"]),
    );
    expect(classesOf("body")).toContain("last:pb-5");
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = dialogRecipe();
    const placed = dialogRecipe({ classNames: { content: "min-h-80" } });

    expect(placed.content).toBe(`${plain.content} min-h-80`);
    expect({ ...placed, content: plain.content }).toStrictEqual(plain);
  });
});
