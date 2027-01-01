import type { PanelBaseProps, PanelProps } from "./panel.entry.ts";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { expectLogged } from "@gom/vitest-config/log";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Button } from "#src/button/button.entry.ts";
import { Panel } from "./panel.entry.ts";

type OnOpenChange = (open: boolean) => void;
type OnEscapeKeyDown = (event: KeyboardEvent) => void;

/** The props that the panels of these tests share. */
type Shared = "children" | "closeLabel" | "title" | "trigger";

/** The name of the button that closes the sheet: a popover has none, so it tells one from the other. */
const CLOSE = "Đóng";

// Where a panel stands, and what takes the focus in it, are tested in a
// browser (`apps/site/browser/panel.test.ts`): jsdom lays nothing out.

/** Makes the screen wide, or narrow, from now on: jsdom answers no media query. */
function screenIs(wide: boolean): void {
  vi.stubGlobal("matchMedia", () => ({ matches: wide }));
}

/** The props of a Panel that a test gives. */
type Given = PanelProps extends infer Props
  ? Props extends unknown
    ? Omit<Props, Shared> & Partial<Pick<PanelBaseProps, Shared>>
    : never
  : never;

/** The panel of these tests, opened by the button named "Giọng đọc". */
function voices(given: Given = {}): ReactNode {
  const all: PanelProps = {
    children: <input aria-label="Tên giọng" />,
    closeLabel: CLOSE,
    title: "Chọn giọng",
    trigger: <Button>Giọng đọc</Button>,
    ...given,
  };
  return createElement(Panel, all);
}

/** A button of an app that takes no props, so nothing that a panel gives its button reaches the page. */
function Deaf(): ReactNode {
  return <button type="button">Giọng đọc</button>;
}

/** The button that opens the panel, also while a sheet hides the page behind it. */
function opener(): HTMLElement {
  return screen.getByRole("button", { hidden: true, name: "Giọng đọc" });
}

/** Waits until `holds` is true: Ark UI moves the focus, and takes what floats out of the page, a frame after what asked for it. */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** The panel, once it is open and the focus is in it. */
async function opened(): Promise<HTMLElement> {
  const box = await screen.findByRole("dialog");
  await until(
    () => box.contains(document.activeElement),
    "the focus is in the panel",
  );
  return box;
}

/** Waits until no panel is in the page, and its button has the focus. */
async function gone(): Promise<void> {
  await until(
    () =>
      screen.queryByRole("dialog") === null &&
      document.activeElement === opener(),
    "the panel has left the page and its button has the focus",
  );
}

/** Whether the panel that is open is a sheet. */
function isSheet(): boolean {
  return screen.queryByRole("button", { name: CLOSE }) !== null;
}

describe(Panel, () => {
  it.each([
    ["wide", "popover", true],
    ["narrow", "sheet", false],
  ])(
    "on a %s screen is a %s, named by its title and described by its description, which Escape closes back to its button",
    async (_screen: string, _kind: string, wide: boolean) => {
      expect.assertions(5);

      screenIs(wide);
      const user = setupUser();
      const onOpenChange = vi.fn<OnOpenChange>();
      render(voices({ description: "Từ câu kế tiếp.", onOpenChange }));

      await user.click(opener());
      const box = await opened();

      expect(isSheet()).toBe(!wide);
      expect(box).toHaveAccessibleName("Chọn giọng");
      expect(box).toHaveAccessibleDescription("Từ câu kế tiếp.");

      await user.keyboard("{Escape}");
      await gone();

      expect(onOpenChange.mock.calls).toStrictEqual([[true], [false]]);
      expect(opener()).toHaveAttribute("aria-expanded", "false");
    },
  );

  it.each([
    ["popover", true],
    ["sheet", false],
  ])(
    "says on its button that it is open while it is a %s, and only then",
    async (_kind: string, wide: boolean) => {
      expect.assertions(3);

      screenIs(wide);
      const user = setupUser();
      render(voices());

      expect(opener()).toHaveAttribute("aria-expanded", "false");

      await user.click(opener());
      await opened();

      expect(opener()).toHaveAttribute("aria-expanded", "true");

      await user.keyboard("{Escape}");
      await gone();

      expect(opener()).toHaveAttribute("aria-expanded", "false");
    },
  );

  it.each([
    ["popover", true],
    ["sheet", false],
  ])(
    "stays a %s, with what was typed in it, when the screen changes while it is open, and is chosen again the next time",
    async (_kind: string, wide: boolean) => {
      expect.assertions(4);

      screenIs(wide);
      const user = setupUser();
      const { rerender } = render(voices());
      await user.click(opener());
      await opened();
      await user.type(screen.getByLabelText("Tên giọng"), "Lan");

      screenIs(!wide);
      rerender(voices({ title: "Chọn giọng khác" }));

      expect(isSheet()).toBe(!wide);
      expect(screen.getByLabelText("Tên giọng")).toHaveValue("Lan");

      await user.keyboard("{Escape}");
      await gone();
      await user.click(opener());
      await opened();

      expect(isSheet()).toBe(wide);
      expect(screen.getAllByRole("dialog")).toHaveLength(1);
    },
  );

  it.each([
    ["popover", true],
    ["sheet", false],
  ])(
    "held by the app, is a %s as the app opens it, and asks the app to close without closing itself",
    async (_kind: string, wide: boolean) => {
      expect.assertions(3);

      screenIs(wide);
      const user = setupUser();
      const onOpenChange = vi.fn<OnOpenChange>();
      const { rerender } = render(voices({ onOpenChange, open: false }));

      rerender(voices({ onOpenChange, open: true }));
      const box = await opened();

      expect(isSheet()).toBe(!wide);

      await user.keyboard("{Escape}");

      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
      expect(box).toBeVisible();

      rerender(voices({ onOpenChange, open: false }));
      await gone();
    },
  );

  it.each([
    ["popover", true],
    ["sheet", false],
  ])(
    "as a %s, gives its id, its ref, its data and its classes to what is open, and keeps its own attributes",
    async (_kind: string, wide: boolean) => {
      expect.assertions(4);

      screenIs(wide);
      const user = setupUser();
      const ref = createRef<HTMLDivElement>();
      render(
        voices({
          className: "min-h-40",
          "data-part": "của-app",
          "data-testid": "giong",
          id: "giong",
          ref,
        }),
      );
      await user.click(opener());
      const box = await opened();

      expect(box).toBe(ref.current);
      expect(box).toHaveAttribute("id", "giong");
      expect(box).toHaveClass("min-h-40");
      expect([box.dataset["testid"], box.dataset["part"]].join(" ")).toBe(
        "giong content",
      );
    },
  );

  it.each([
    ["popover", true],
    ["sheet", false],
  ])(
    "as a %s, stays open on an Escape that the app keeps for itself",
    async (_kind: string, wide: boolean) => {
      expect.assertions(2);

      screenIs(wide);
      const user = setupUser();
      const onOpenChange = vi.fn<OnOpenChange>();
      const onEscapeKeyDown = vi.fn<OnEscapeKeyDown>((event: KeyboardEvent) => {
        event.preventDefault();
      });
      render(voices({ onEscapeKeyDown, onOpenChange }));
      await user.click(opener());
      await opened();

      await user.keyboard("{Escape}");

      expect(onEscapeKeyDown).toHaveBeenCalledOnce();
      expect(onOpenChange.mock.calls).toStrictEqual([[true]]);
    },
  );

  it("open from the start, is not in what a server renders, which does not know the screen, and appears once the page has taken over", async () => {
    expect.assertions(5);

    const panel = voices({ onOpenChange: vi.fn<OnOpenChange>(), open: true });
    const ask = vi.fn<() => { readonly matches: boolean }>(() => ({
      matches: false,
    }));
    vi.stubGlobal("matchMedia", ask);
    const html = renderToString(panel);
    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.append(container);

    expect(ask).not.toHaveBeenCalled();
    expect(container).toHaveTextContent(/^Giọng đọc$/u);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const button = opener();
    render(panel, { container, hydrate: true });
    await opened();

    expect(isSheet()).toBe(true);
    expect(opener()).toBe(button);
  });

  it("warns in development, by its own name, of a trigger that took no props", () => {
    screenIs(true);
    render(voices({ trigger: <Deaf /> }));

    expectLogged(
      "warn",
      /^Gốm: the trigger of a Panel did not take the props/u,
    );

    expect(opener()).not.toHaveAttribute("aria-haspopup");
  });
});
