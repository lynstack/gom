import { describe, expect, it } from "vitest";

import type { ToastPart, ToastVariant } from "./toast.ts";
import { PRESSABLE } from "#src/parts/button-parts.ts";
import { buttonRecipe } from "#src/button/button.ts";
import { iconButtonRecipe } from "#src/icon-button/icon-button.ts";
import { toastRecipe } from "./toast.ts";

/** The classes of one part of a toast, one by one. */
function classesOf(part: ToastPart, variant?: ToastVariant): readonly string[] {
  return toastRecipe({ variant })[part].split(" ");
}

/** How a toast moves to its place: over 200 ms, on the curve of a sheet. */
const SLIDE = "200ms_cubic-bezier(0.32,0.72,0,1)";

/** What hides a part of a toast that stands behind the front one of a pile. */
const BEHIND = "group-data-overlap:group-data-sibling:opacity-0";

/** What draws a mark in forced colors: its shape in the color of the words, its sign in that of the box. */
const FORCED = [
  "forced-colors:fill-[CanvasText]",
  "forced-colors:stroke-[CanvasText]",
  "forced-colors:text-[color:Canvas]",
];

describe("the recipe of a toast", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(toastRecipe())).toStrictEqual([
      "group",
      "root",
      "mark",
      "body",
      "words",
      "title",
      "description",
      "actionTrigger",
      "closeTrigger",
      "icon",
      "clearTrigger",
    ]);
  });

  it("places the toasts one step over the layer of what floats, and shows no ring around their place, which has no size", () => {
    expect(classesOf("group")).toStrictEqual(["z-(--z-toast)", "outline-none"]);
  });

  it("draws a toast on popover with an edge in border and a shadow, with a corner of 12 px, in every variant", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "bg-popover",
        "text-popover-foreground",
        "border",
        "border-border",
        "shadow-lg",
        "rounded-xl",
        "text-sm",
      ]),
    );
    expect(classesOf("root", "destructive")).toStrictEqual(classesOf("root"));
  });

  it("makes a toast 360 px wide, never wider than the screen less 16 px at each side, and as wide as its place at the top of a phone", () => {
    expect(
      classesOf("root").filter((name: string) =>
        /(?:^|:)(?:max-)?w-/u.test(name),
      ),
    ).toStrictEqual([
      "w-90",
      "max-w-[calc(100vw-2rem)]",
      "data-[side=top]:w-full",
    ]);
  });

  it("gives a toast 8 px of room, and 16 px at its start, with 12 px between its mark, its words and its button", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "flex",
        "items-start",
        "gap-3",
        "py-2",
        "ps-4",
        "pe-2",
      ]),
    );
  });

  it("stands a toast where Ark UI says, at the size and the opacity it gives", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "[translate:var(--x)_var(--y)]",
        "[scale:var(--scale)]",
        "opacity-(--opacity)",
        "z-(--z-index)",
      ]),
    );
  });

  it("makes a toast as tall as what it holds, and in a pile alone as tall as Ark UI says", () => {
    expect(
      classesOf("root").filter((name: string) => /(?:^|:)h-/u.test(name)),
    ).toStrictEqual(["data-overlap:h-(--height)"]);
  });

  it("makes a toast a container, which its action is placed by, and hangs what keeps the pointer in the toasts under a toast at the top of a screen", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "@container",
        "data-[side=top]:*:data-[ghost=after]:top-full",
      ]),
    );
  });

  it("moves a toast to its place over 200 ms and lets it leave over 140 ms, and changes its height at once", () => {
    expect(
      classesOf("root").filter((name: string) => name.includes("transition")),
    ).toStrictEqual([
      `[transition:translate_${SLIDE},scale_${SLIDE},opacity_${SLIDE}]`,
      "data-[state=closed]:[transition:translate_140ms_ease-in,opacity_140ms_ease-in]",
    ]);
  });

  it("shows the focus ring 2 px from a toast that has the focus, and from each toast while their place has it", () => {
    expect(
      classesOf("root").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
      "in-focus:outline-2",
      "in-focus:outline-offset-2",
      "in-focus:outline-ring",
    ]);
  });

  it("in a pile, shows the box alone of a toast behind the front one, and nothing of one behind the third", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "group",
        "peer",
        "data-overlap:nth-[n+4]:opacity-0",
      ]),
    );
    expect(
      (["mark", "body", "closeTrigger"] as const).filter(
        (part: ToastPart) => !classesOf(part).includes(BEHIND),
      ),
    ).toStrictEqual([]);
  });

  it("lets the words and the mark fade in over the 200 ms of a pile that spreads", () => {
    expect(
      (["mark", "body"] as const).map((part: ToastPart) =>
        classesOf(part).filter((name: string) => name.includes("transition")),
      ),
    ).toStrictEqual([
      [`[transition:opacity_${SLIDE}]`],
      [`[transition:opacity_${SLIDE}]`],
    ]);
  });

  it("makes the mark a shape of 20 px, level with the first line of the words, under a finger too", () => {
    expect(classesOf("mark")).toStrictEqual(
      expect.arrayContaining([
        "size-5",
        "shrink-0",
        "mt-1.5",
        "pointer-coarse:mt-3",
      ]),
    );
    expect(classesOf("words")).toStrictEqual(
      expect.arrayContaining(["py-1.5", "pointer-coarse:py-3"]),
    );
  });

  it.each([
    [
      "success",
      "fill-success-foreground stroke-success-foreground text-success",
    ],
    [
      "warning",
      "fill-warning-foreground stroke-warning-foreground text-warning",
    ],
    [
      "destructive",
      "fill-destructive stroke-destructive text-destructive-foreground",
    ],
  ] as const)(
    "fills the mark of %s with one color of its pair, and draws its sign in the other, and in forced colors as the words and the box",
    (variant: ToastVariant, colors: string) => {
      expect(
        classesOf("mark", variant).filter(
          (name: string) => !classesOf("mark").includes(name),
        ),
      ).toStrictEqual([...colors.split(" "), ...FORCED]);
    },
  );

  it("gives the mark of neutral no color: it draws none", () => {
    expect(
      classesOf("mark").filter((name: string) =>
        /^(?:fill|stroke|text)-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("stands the action under the words, 8 px from them, and at the end of their line, 12 px after them, where the toast has 288 px for what it holds", () => {
    expect(
      classesOf("body").filter((name: string) => !name.includes("opacity")),
    ).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-1",
      "flex-col",
      "items-start",
      "gap-2",
      "@2xs:flex-row",
      "@2xs:gap-3",
    ]);
    expect(classesOf("words")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "self-stretch",
      "py-1.5",
      "wrap-break-word",
      "@2xs:flex-1",
      "pointer-coarse:py-3",
    ]);
  });

  it("sets the title at weight 500, and the description 2 px under it in muted-foreground", () => {
    expect(classesOf("title")).toStrictEqual(
      expect.arrayContaining(["font-medium", "-my-1"]),
    );
    expect(classesOf("description")).toStrictEqual(
      expect.arrayContaining(["-mt-0.5", "-mb-1", "text-muted-foreground"]),
    );
  });

  it.each(["title", "description"] as const)(
    "cuts the %s on one line, with 4 px of room above and under it for the marks that stand over a line, and shows it whole under the pointer and with the focus in its toast",
    (part: ToastPart) => {
      expect(
        classesOf(part).filter(
          (name: string) => !/^(?:-m[tby]-|font-|text-)/u.test(name),
        ),
      ).toStrictEqual([
        "truncate",
        "py-1",
        "group-hover:whitespace-normal",
        "group-focus-within:whitespace-normal",
      ]);
    },
  );

  it("draws the action as an outline button of 32 px, whose words stay on one line and which takes its room from the words", () => {
    expect(toastRecipe().actionTrigger).toBe(
      buttonRecipe({
        className: "shrink-0 whitespace-nowrap",
        size: "sm",
        variant: "outline",
      }),
    );
  });

  it("draws the button that closes every toast as an outline button of 32 px with a shadow, which also slides and fades", () => {
    const button = buttonRecipe({ size: "sm", variant: "outline" }).split(" ");
    const moves = PRESSABLE.split(" ").filter((name: string) =>
      name.includes("transition"),
    );

    expect(classesOf("clearTrigger")).toStrictEqual(
      expect.arrayContaining(
        button.filter((name: string) => !moves.includes(name)),
      ),
    );
    expect(
      classesOf("clearTrigger").filter(
        (name: string) => !button.includes(name),
      ),
    ).toStrictEqual([
      "end-0",
      "z-(--z-index)",
      "whitespace-nowrap",
      "shadow-lg",
      `[transition:color_150ms,background-color_150ms,border-color_150ms,scale_120ms_ease-out,opacity_${SLIDE},translate_${SLIDE}]`,
      "[translate:0_calc(var(--lift)*(var(--offset)+var(--initial-height)+var(--gap)))]",
      "peer-data-overlap:pointer-events-none",
      "peer-data-overlap:opacity-0",
      "data-[state=closed]:pointer-events-none",
      "data-[state=closed]:opacity-0",
    ]);
    expect(moves).toStrictEqual([
      "[transition:color_150ms,background-color_150ms,border-color_150ms,scale_120ms_ease-out]",
    ]);
  });

  it("draws the button that closes as a ghost icon button of 32 px, with a cross of 16 px", () => {
    expect(toastRecipe().closeTrigger).toBe(
      `${iconButtonRecipe({ size: "sm", variant: "ghost" })} ${BEHIND}`,
    );
    expect(classesOf("icon")).toStrictEqual(["size-4"]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = toastRecipe();
    const lifted = toastRecipe({ classNames: { group: "mb-16" } });

    expect(lifted.group).toBe(`${plain.group} mb-16`);
    expect({ ...lifted, group: plain.group }).toStrictEqual(plain);
  });
});
