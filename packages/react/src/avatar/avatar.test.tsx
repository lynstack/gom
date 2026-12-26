import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ReactElement } from "react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Avatar, avatarRecipe } from "./avatar.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Its sizes, its ring and its colors, a picture that a browser loads or
// fails to, and the marks of a stacked accent are tested in a browser
// (`apps/site/browser/avatar.test.ts`): jsdom lays nothing out, and
// loads no picture.

const PICTURE = "/pictures/linh.png";

/** The part `name` of the avatar in the page, by the name it carries. */
function part(name: string): Element | null {
  return document.querySelector(`[data-part="${name}"]`);
}

/**
 * Tells the picture in the page that it has loaded, or that it has
 * failed, as a browser does, and lets Ark UI answer: it does so a moment
 * after the event.
 */
async function tell(event: "error" | "load"): Promise<void> {
  await act(async () => {
    fireEvent[event](screen.getByAltText(""));
    await Promise.resolve();
  });
}

/** A dot, the mark of an app. */
function dot(): ReactElement {
  return <i data-testid="dot" />;
}

describe(Avatar, () => {
  it("is a span that holds the initials, hidden from screen readers, with no role", () => {
    render(<Avatar initials="LN" />);

    const root = part("root");

    expect(root?.tagName).toBe("SPAN");
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).not.toHaveAttribute("role");
    expect(root).toHaveTextContent("LN");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("gives each part the classes of the recipe, by the name of the part", () => {
    render(<Avatar initials="LN" mark={dot()} src={PICTURE} />);

    expect(unnamedParts(avatarRecipe())).toStrictEqual([]);
  });

  it.each([
    [{}, avatarRecipe()],
    [{ identity: 1 } as const, avatarRecipe({ identity: 1 })],
    [{ identity: 5 } as const, avatarRecipe({ identity: 5 })],
    [{ size: "sm" } as const, avatarRecipe({ size: "sm" })],
    [{ size: "lg" } as const, avatarRecipe({ size: "lg" })],
    [
      { className: "-ms-1.5", identity: 3, size: "sm" } as const,
      avatarRecipe({
        classNames: { root: "-ms-1.5" },
        identity: 3,
        size: "sm",
      }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe, on the circle and on the initials",
    (
      props: {
        readonly className?: string;
        readonly identity?: 1 | 3 | 5;
        readonly size?: "lg" | "sm";
      },
      classes: Readonly<Record<string, string>>,
    ) => {
      render(
        <Avatar
          className={props.className}
          identity={props.identity}
          initials="Ấ"
          size={props.size}
        />,
      );

      expect(part("root")).toHaveAttribute("class", classes["root"]);
      expect(part("fallback")).toHaveAttribute("class", classes["fallback"]);
    },
  );

  it("has no picture and no mark when the app gives none", () => {
    render(<Avatar initials="LN" />);

    expect(part("image")).toBeNull();
    expect(part("mark")).toBeNull();
    expect(part("root")?.children).toHaveLength(1);
  });

  it("hands the app's ref the circle, which wears the app's id", () => {
    const circle = createRef<HTMLSpanElement>();
    render(<Avatar id="linh" initials="LN" ref={circle} />);

    expect(circle.current).toBe(part("root"));
    expect(circle.current).toHaveAttribute("id", "linh");
  });

  it("is found by Ark UI under the app's id: a picture that leaves the circle leaves the initials", async () => {
    expect.assertions(2);

    const { rerender } = render(
      <Avatar id="linh" initials="LN" src={PICTURE} />,
    );
    await tell("load");

    expect(part("fallback")).toHaveAttribute("hidden");

    // Ark UI watches the children of the root, which it finds by its id.
    await act(async () => {
      rerender(<Avatar id="linh" initials="LN" />);
      await Promise.resolve();
    });

    expect(part("fallback")).not.toHaveAttribute("hidden");
  });

  it("wears the app's data attributes on the circle, which never take the place of its own, and no other attribute of the app", () => {
    render(
      <Avatar
        aria-label="Linh"
        data-part="x"
        data-scope="y"
        data-testid="linh"
        initials="LN"
      />,
    );

    const root = part("root");

    expect(root).toHaveAttribute("data-testid", "linh");
    expect(root).toHaveAttribute("data-scope", "avatar");
    expect(root).not.toHaveAttribute("aria-label");
    expect(document.querySelectorAll("[data-part='x']")).toHaveLength(0);
  });

  it("takes no focus: Tab passes it by", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <>
        <Avatar initials="LN" src={PICTURE} />
        <button type="button">Mở hồ sơ</button>
      </>,
    );

    await user.tab();

    expect(part("root")).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("button", { name: "Mở hồ sơ" })).toHaveFocus();
  });
});

describe("the picture of an Avatar", () => {
  it("is an image with no words of its own, at the address the app gives", () => {
    render(<Avatar initials="LN" src={PICTURE} />);

    expect(part("image")?.tagName).toBe("IMG");
    expect(part("image")).toHaveAttribute("src", PICTURE);
    expect(part("image")).toHaveAttribute("alt", "");
  });

  it("is hidden while it loads, and the initials show", () => {
    render(<Avatar initials="LN" src={PICTURE} />);

    expect(part("image")).toHaveAttribute("hidden");
    expect(part("fallback")).not.toHaveAttribute("hidden");
    expect(part("fallback")).toHaveTextContent("LN");
  });

  it("takes the place of the initials once it has loaded", async () => {
    expect.assertions(2);

    render(<Avatar initials="LN" src={PICTURE} />);

    await tell("load");

    expect(part("image")).not.toHaveAttribute("hidden");
    expect(part("fallback")).toHaveAttribute("hidden");
  });

  it("stays hidden when it fails, and the initials stay", async () => {
    expect.assertions(2);

    render(<Avatar initials="LN" src={PICTURE} />);

    await tell("error");

    expect(part("image")).toHaveAttribute("hidden");
    expect(part("fallback")).not.toHaveAttribute("hidden");
  });

  it("is drawn by a server hidden, beside the initials, which show", () => {
    const markup = renderToString(<Avatar initials="LN" src={PICTURE} />);
    const drawn = document.createElement("div");
    drawn.innerHTML = markup;

    expect(drawn.querySelector("[data-part='image']")).toHaveAttribute(
      "hidden",
    );
    expect(drawn.querySelector("[data-part='fallback']")).not.toHaveAttribute(
      "hidden",
    );
    expect(drawn.querySelector("[data-part='root']")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});

describe("the mark of an Avatar", () => {
  it("stands in its own part, in the circle, after the initials and the picture", () => {
    render(<Avatar initials="LN" mark={dot()} src={PICTURE} />);

    expect(part("mark")).toContainElement(screen.getByTestId("dot"));
    expect(part("root")?.lastElementChild).toBe(part("mark"));
    expect(part("fallback")).not.toContainElement(screen.getByTestId("dot"));
  });
});
