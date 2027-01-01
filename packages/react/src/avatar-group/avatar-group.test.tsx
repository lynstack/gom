import { AvatarGroup, avatarGroupRecipe } from "./avatar-group.entry.ts";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { GroupedAvatar } from "./avatar-group.entry.ts";
import { createRef } from "react";
import { renderToString } from "react-dom/server";

import { Button } from "#src/button/button.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Its sizes, how far a circle lies over the one before, and what is cut
// of it are tested in a browser
// (`apps/site/browser/avatar-group.test.ts`): jsdom lays nothing out.

/** As many people as asked, each with an initial of their own: A, B, C. */
function people(length: number): readonly GroupedAvatar[] {
  return Array.from({ length }, (_one: unknown, at: number) => ({
    id: `nguoi-${at}`,
    initials: String.fromCodePoint(65 + at),
  }));
}

/** What the eye reads in each circle of the group, in order. */
function circles(): readonly (string | null)[] {
  return [...document.querySelectorAll('[data-part="item"]')].map(
    (item: Element) => item.textContent,
  );
}

describe(AvatarGroup, () => {
  it("is read by its label, and by nothing of its avatars", () => {
    render(
      <Button>
        <AvatarGroup avatars={people(6)} label="Ánh, Bình và 4 người nữa" />
      </Button>,
    );

    expect(
      screen.getByRole("button", { name: "Ánh, Bình và 4 người nữa" }),
    ).toBeVisible();
  });

  it("gives each part the classes of the recipe, by the name of the part", () => {
    render(<AvatarGroup avatars={people(6)} label="Ánh và 5 người nữa" />);

    expect(unnamedParts(avatarGroupRecipe())).toStrictEqual([]);
  });

  it.each<[string, number, number | undefined, number | undefined, string]>([
    ["one person", 1, undefined, undefined, "A"],
    ["as many as fit", 4, undefined, undefined, "A B C D"],
    ["one more than fit, never as +1", 5, undefined, undefined, "A B C +2"],
    ["with a max", 5, undefined, 5, "A B C D E"],
    ["with a max of one", 5, undefined, 1, "+5"],
    ["a few of many", 3, 128, undefined, "A B C +125"],
    ["fewer than there is room for, of many", 2, 128, undefined, "A B +126"],
    ["all but one given", 3, 4, undefined, "A B C +1"],
    ["a count under what is given", 3, 1, undefined, "A B C"],
    ["nobody", 0, undefined, undefined, ""],
  ])(
    "shows %s",
    (
      ...[, given, count, max, shown]: readonly [
        string,
        number,
        number | undefined,
        number | undefined,
        string,
      ]
    ) => {
      render(
        <AvatarGroup
          avatars={people(given)}
          count={count}
          label="Mọi người"
          max={max}
        />,
      );

      expect(circles().join(" ")).toBe(shown);
    },
  );

  it("gives each avatar its size, its color and its picture", () => {
    render(
      <AvatarGroup
        avatars={[{ id: "a", identity: 2, initials: "A", src: "/a.png" }]}
        label="Ánh"
        size="lg"
      />,
    );
    const avatar = document.querySelector('[data-scope="avatar"]');

    expect(avatar).toHaveClass("size-10", "border-identity-2");
    expect(avatar?.querySelector("img")).toHaveAttribute("src", "/a.png");
  });

  it("gives its root the app's ref, id, class and data attributes", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <AvatarGroup
        avatars={people(2)}
        className="ms-2"
        data-part="cua-app"
        data-testid="nhom"
        id="nhom"
        label="Ánh và Bình"
        ref={ref}
      />,
    );
    const root = screen.getByTestId("nhom");

    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute("id", "nhom");
    expect(root).toHaveAttribute("data-part", "root");
    expect(root).toHaveClass("ms-2");
  });

  it("is drawn whole by a server", () => {
    expect(
      renderToString(<AvatarGroup avatars={people(6)} label="Mọi người" />),
    ).toContain("+3");
  });
});
