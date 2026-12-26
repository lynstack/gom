import { describe, expect, it } from "vitest";

import type { AvatarIdentity, AvatarPart, AvatarSize } from "./avatar.ts";
import { avatarRecipe } from "./avatar.ts";

/** The classes of one part of an avatar, one by one. */
function classesOf(
  part: AvatarPart,
  props?: Parameters<typeof avatarRecipe>[0],
): readonly string[] {
  return avatarRecipe(props)[part].split(" ");
}

/** The classes of the circle that draw its edge: how wide, and in what color. */
function ringOf(props?: Parameters<typeof avatarRecipe>[0]): readonly string[] {
  return classesOf("root", props).filter((name: string) =>
    name.startsWith("border"),
  );
}

const IDENTITIES = [1, 2, 3, 4, 5] as const;

describe("the recipe of an avatar", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(avatarRecipe())).toStrictEqual([
      "root",
      "fallback",
      "image",
      "mark",
    ]);
  });

  it("is md with a plain edge when nothing is chosen", () => {
    expect(avatarRecipe()).toStrictEqual(
      avatarRecipe({ identity: "none", size: "md" }),
    );
    expect(ringOf()).toStrictEqual(["border-border", "border-2"]);
  });

  it.each(IDENTITIES)(
    "rings the circle in identity-%d, and in no other color",
    (identity: AvatarIdentity) => {
      expect(ringOf({ identity })).toStrictEqual([
        `border-identity-${identity}`,
        "border-2",
      ]);
    },
  );

  it.each<[AvatarSize, readonly string[], string]>([
    ["sm", ["size-5", "border"], "text-[0.625rem]/none"],
    ["md", ["size-7", "border-2"], "text-xs/none"],
    ["lg", ["size-10", "border-2"], "text-sm/none"],
  ])(
    "at %s is a circle of %j, with initials of %s",
    (size: AvatarSize, circle: readonly string[], text: string) => {
      expect(
        classesOf("root", { size }).filter((name: string) =>
          /^(?:size-\d+|border(?:-\d)?)$/u.test(name),
        ),
      ).toStrictEqual([...circle]);
      expect(
        classesOf("fallback", { size }).filter((name: string) =>
          name.startsWith("text-"),
        ),
      ).toStrictEqual([text]);
    },
  );

  it("is a circle filled with card, with card-foreground for its initials, that never shrinks in a row", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "rounded-full",
        "bg-card",
        "text-card-foreground",
        "shrink-0",
        "place-items-center",
      ]),
    );
  });

  it("writes the initials in capitals, at weight 600", () => {
    expect(classesOf("fallback")).toStrictEqual(
      expect.arrayContaining(["font-semibold", "uppercase"]),
    );
  });

  it("lays the picture over the whole circle inside the ring, cut to it and to its own proportions", () => {
    expect(classesOf("image")).toStrictEqual([
      "absolute",
      "inset-0",
      "size-full",
      "rounded-full",
      "object-cover",
    ]);
    expect(classesOf("root")).toContain("relative");
  });

  it("places the mark at the lower end, 4 px past the inside of the ring", () => {
    expect(classesOf("mark")).toStrictEqual([
      "absolute",
      "-end-1",
      "-bottom-1",
      "grid",
    ]);
  });

  it("does not clip: the mark stands outside the circle, and no accent is cut", () => {
    expect(
      Object.values(avatarRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) => name.startsWith("overflow")),
    ).toStrictEqual([]);
  });

  it("adds the caller's classes to a part after its own", () => {
    expect(avatarRecipe({ classNames: { root: "ms-2" } }).root).toBe(
      `${avatarRecipe().root} ms-2`,
    );
  });
});
