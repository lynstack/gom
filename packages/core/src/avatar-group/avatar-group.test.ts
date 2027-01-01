import { describe, expect, it } from "vitest";

import type { AvatarGroupPart } from "./avatar-group.ts";
import type { AvatarSize } from "#src/avatar/avatar.ts";
import { avatarGroupRecipe } from "./avatar-group.ts";

/** The classes of one part of a group of avatars, one by one. */
function classesOf(
  part: AvatarGroupPart,
  size?: AvatarSize,
): readonly string[] {
  return avatarGroupRecipe({ size })[part].split(" ");
}

/** How the circles of one size lie over each other, in px. */
interface Overlap {
  readonly gap: number;
  readonly margin: string;
  readonly overlap: number;
  readonly size: AvatarSize;
  readonly width: number;
}

describe("the recipe of a group of avatars", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(avatarGroupRecipe())).toStrictEqual([
      "root",
      "label",
      "item",
      "rest",
    ]);
  });

  it("is md when no size is chosen", () => {
    expect(avatarGroupRecipe()).toStrictEqual(
      avatarGroupRecipe({ size: "md" }),
    );
  });

  // The hole is around the center of the next circle: a width less the
  // overlap, and half a width. It is as wide as half a circle and a gap.
  it.each([
    { gap: 1.5, margin: "-ms-1", overlap: 4, size: "sm", width: 20 },
    { gap: 1.5, margin: "-ms-1", overlap: 4, size: "md", width: 28 },
    { gap: 2, margin: "-ms-1.75", overlap: 7, size: "lg", width: 40 },
  ] as const)(
    "at $size each circle of $width px lies $overlap px over the one before, which is cut $gap px around it",
    ({ gap, margin, overlap, size, width }: Readonly<Overlap>) => {
      const center = width - overlap + width / 2;
      const hole = width / 2 + gap;
      const classes = classesOf("item", size);

      expect(classes).toContain(`[[data-part=item]+&]:${margin}`);
      expect(classes).toContain(
        `not-last:[mask:radial-gradient(circle_at_${center}px_50%,transparent_${hole}px,CanvasText_${hole + 0.5}px)]`,
      );
    },
  );

  it.each<[AvatarSize, readonly string[]]>([
    ["sm", ["h-5", "min-w-5", "border", "text-[0.625rem]/none"]],
    ["md", ["h-7", "min-w-7", "border-2", "text-xs/none"]],
    ["lg", ["h-10", "min-w-10", "border-2", "text-sm/none"]],
  ])(
    "at %s the circle of the number is as tall as an avatar, and wider for a long number",
    (size: AvatarSize, own: readonly string[]) => {
      expect(classesOf("rest", size)).toStrictEqual(
        expect.arrayContaining([...own, "rounded-full", "bg-card"]),
      );
    },
  );

  it("adds the caller's classes to a part after its own", () => {
    expect(avatarGroupRecipe({ classNames: { root: "ms-2" } }).root).toBe(
      `${avatarGroupRecipe().root} ms-2`,
    );
  });
});
