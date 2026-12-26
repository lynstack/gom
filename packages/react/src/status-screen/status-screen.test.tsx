import type { ReactElement, ReactNode } from "react";
import { createRef, useEffect, useRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { StatusScreen, statusScreenRecipe } from "./status-screen.entry.ts";
import { Button } from "#src/button/button.entry.ts";
import type { StatusScreenVariant } from "./status-screen.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Its sizes, its colors, where it stands in a page, the ring of its
// title and the marks of a stacked accent are tested in a browser
// (`apps/site/browser/status-screen.test.ts`): jsdom lays nothing out.

/** The part `name` of the screen in the page, by the name it carries. */
function part(name: string): Element | null {
  return document.querySelector(`[data-part="${name}"]`);
}

/** An icon, the app's own. */
function icon(): ReactElement {
  return <svg data-testid="icon" />;
}

/** A screen with every part. */
function whole(variant?: StatusScreenVariant): ReactNode {
  return (
    <StatusScreen
      actions={<Button>Thử lại</Button>}
      description="Kết nối đã bị ngắt."
      icon={icon()}
      title="Không tải được clip"
      variant={variant}
    >
      <p>Chữ của bạn vẫn còn.</p>
    </StatusScreen>
  );
}

/** A screen of a title alone. */
function gone(): ReactNode {
  return <StatusScreen icon={icon()} title="Clip này đã bị xóa" />;
}

/** A clip with the button that deletes it, or the screen that has taken its place. */
function clip(isGone: boolean): ReactNode {
  return isGone ? gone() : <button type="button">Xóa clip</button>;
}

/** A page with a field in its header, which stays, over a clip or the screen that has taken its place. */
function underAField(isGone: boolean): ReactNode {
  return (
    <>
      <input aria-label="Tìm" />
      {clip(isGone)}
    </>
  );
}

/** A field that takes the focus when it is drawn, as a form of the app's own does. */
function Passphrase(): ReactNode {
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    field.current?.focus();
  }, []);
  return <input aria-label="Mật khẩu" ref={field} />;
}

/** What the server draws of `drawn`, in the page, as a browser holds it before React takes it over. */
function fromServer(drawn: ReactNode): HTMLElement {
  const container = document.createElement("div");
  container.innerHTML = renderToString(drawn);
  document.body.append(container);
  return container;
}

describe(StatusScreen, () => {
  it("is a div with no role, whose title is the heading of the page", () => {
    render(whole());

    const root = part("root");

    expect(root?.tagName).toBe("DIV");
    expect(root).not.toHaveAttribute("role");
    expect(
      screen.getByRole("heading", { level: 1, name: "Không tải được clip" }),
    ).toBe(part("title"));
    expect(document.querySelectorAll("h1")).toHaveLength(1);
  });

  it("carries each part by its name, in the classes of its recipe", () => {
    render(whole());

    expect(unnamedParts(statusScreenRecipe())).toStrictEqual([]);
  });

  it.each<StatusScreenVariant | undefined>([
    undefined,
    "neutral",
    "primary",
    "destructive",
  ])("as %s wears exactly the classes of its recipe", (variant) => {
    render(whole(variant));

    expect(unnamedParts(statusScreenRecipe({ variant }))).toStrictEqual([]);
    expect(part("indicator")).toHaveAttribute(
      "class",
      statusScreenRecipe({ variant }).indicator,
    );
  });

  it("adds the app's classes to its root, after its own", () => {
    render(
      <StatusScreen className="col-span-2" icon={icon()} title="Đã xóa" />,
    );

    expect(part("root")).toHaveAttribute(
      "class",
      `${statusScreenRecipe().root} col-span-2`,
    );
  });

  it("holds the app's icon in a circle that is hidden from screen readers", () => {
    render(whole());

    expect(part("indicator")).toHaveAttribute("aria-hidden", "true");
    expect(part("indicator")).toContainElement(screen.getByTestId("icon"));
  });

  it("writes the description in a paragraph, the actions after it, and what was kept last", () => {
    render(whole());

    expect(part("description")?.tagName).toBe("P");
    expect(part("description")).toHaveTextContent("Kết nối đã bị ngắt.");
    expect(part("action")).toContainElement(
      screen.getByRole("button", { name: "Thử lại" }),
    );
    expect(part("body")).toHaveTextContent("Chữ của bạn vẫn còn.");
  });

  it("holds its parts in the order they are read: the circle, the title, the description, the actions, what was kept", () => {
    render(whole());

    expect([
      part("root")?.firstElementChild,
      part("indicator")?.nextElementSibling,
      part("title")?.nextElementSibling,
      part("description")?.nextElementSibling,
      part("action")?.nextElementSibling,
      part("root")?.lastElementChild,
    ]).toStrictEqual([
      part("indicator"),
      part("title"),
      part("description"),
      part("action"),
      part("body"),
      part("body"),
    ]);
  });

  it("has no description, no actions and nothing kept when the app gives none", () => {
    render(gone());

    expect(part("description")).toBeNull();
    expect(part("action")).toBeNull();
    expect(part("body")).toBeNull();
    expect(part("root")?.children).toHaveLength(2);
  });

  it.each([[false], [""], [undefined]])(
    "has no description, no actions and nothing kept when the app gives %o for each, as a condition that does not hold does",
    (nothing: ReactNode) => {
      render(
        <StatusScreen
          actions={nothing}
          description={nothing}
          icon={icon()}
          title="Clip này đã bị xóa"
        >
          {nothing}
        </StatusScreen>,
      );

      expect(part("description")).toBeNull();
      expect(part("action")).toBeNull();
      expect(part("body")).toBeNull();
      expect(part("root")?.children).toHaveLength(2);
    },
  );

  it("hands the app's ref its root, which wears the app's id, and the title still takes the focus", () => {
    const root = createRef<HTMLDivElement>();
    render(
      <StatusScreen
        icon={icon()}
        id="da-xoa"
        ref={root}
        title="Clip này đã bị xóa"
      />,
    );

    expect(root.current).toBe(part("root"));
    expect(root.current).toHaveAttribute("id", "da-xoa");
    expect(
      screen.getByRole("heading", { name: "Clip này đã bị xóa" }),
    ).toHaveFocus();
  });

  it("has no id when the app gives none", () => {
    render(gone());

    expect(part("root")).not.toHaveAttribute("id");
  });

  it("wears the app's data attributes on its root, which never take the place of its own, and no other attribute of the app", () => {
    render(
      <StatusScreen
        aria-label="Lỗi"
        data-part="x"
        data-testid="đã-xóa"
        icon={icon()}
        title="Clip này đã bị xóa"
      />,
    );

    expect(part("root")).toHaveAttribute("data-testid", "đã-xóa");
    expect(part("root")).toHaveTextContent("Clip này đã bị xóa");
    expect(part("root")).not.toHaveAttribute("aria-label");
    expect(document.querySelectorAll("[data-part='x']")).toHaveLength(0);
  });

  it("is drawn by a server whole, with its title out of the order of Tab", () => {
    const markup = renderToString(whole());

    expect(markup).toContain("Không tải được clip");
    expect(markup).toContain('tabindex="-1"');
  });
});

describe("the title of a StatusScreen", () => {
  it("takes the focus when the screen takes the place of what had it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { rerender } = render(clip(false));
    await user.tab();

    expect(screen.getByRole("button", { name: "Xóa clip" })).toHaveFocus();

    rerender(clip(true));

    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
  });

  it("takes the focus when the screen appears and nothing has it", () => {
    render(gone());

    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
  });

  it("leaves the focus with what still has it in the page", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { rerender } = render(underAField(false));
    await user.click(screen.getByRole("textbox", { name: "Tìm" }));

    rerender(underAField(true));

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Tìm" })).toHaveFocus();
  });

  it("leaves the focus with a field of its own actions that asks for it", () => {
    render(
      <StatusScreen
        actions={<Passphrase />}
        icon={icon()}
        title="Clip này đã được khóa"
      />,
    );

    expect(screen.getByRole("textbox", { name: "Mật khẩu" })).toHaveFocus();
  });

  it("does not take the focus of a screen that the server drew, when the browser takes it over", () => {
    const container = fromServer(gone());

    render(gone(), { container, hydrate: true });

    expect(screen.getByRole("heading", { level: 1 })).not.toHaveFocus();
    expect(document.body).toHaveFocus();
  });

  it("takes the focus once: drawn again, it leaves the focus where a person has moved it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { rerender } = render(underAField(true));

    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();

    await user.click(screen.getByRole("textbox", { name: "Tìm" }));
    screen.getByRole<HTMLInputElement>("textbox", { name: "Tìm" }).blur();
    rerender(underAField(true));

    expect(document.body).toHaveFocus();
  });

  it("is passed by Tab, which goes to the first action", async () => {
    expect.assertions(1);

    const user = setupUser();
    const container = fromServer(whole());
    render(whole(), { container, hydrate: true });

    await user.tab();

    expect(screen.getByRole("button", { name: "Thử lại" })).toHaveFocus();
  });
});
