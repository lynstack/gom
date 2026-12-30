import type {
  PopoverBaseProps,
  PopoverOpenProps,
  PopoverProps,
} from "./popover.entry.ts";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { expectLogged } from "@gom/vitest-config/log";
import { setupUser } from "@gom/vitest-config/user";

import { Popover, popoverRecipe } from "./popover.entry.ts";
import { Button } from "#src/button/button.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnOpenChange = (open: boolean) => void;
type OnEscapeKeyDown = (event: KeyboardEvent) => void;

// Where the box stands, its arrow, which control takes the focus, where
// Tab goes from it, where the focus stays after a press on another
// control, and how it looks are tested in a browser
// (`apps/site/browser/popover.test.ts`): jsdom lays nothing out, and so
// counts no control as one that is in sight.

/** The props of a Popover that a test gives: all but its button and what it holds, which the tests share. */
type Given = PopoverProps extends infer Props
  ? Props extends unknown
    ? Omit<Props, "children" | "trigger"> & {
        readonly trigger?: PopoverProps["trigger"];
      }
    : never
  : never;

/** What the popover of these tests holds: a line of words, and a button. */
function held(): ReactNode {
  return (
    <>
      <p>Người nhận chỉ nghe được.</p>
      <Button>Gửi lời mời</Button>
    </>
  );
}

/** A popover of these tests, opened by the button named "Chia sẻ", with a button after it. */
function shared(props: Given = {}): ReactNode {
  const all: PopoverProps = {
    children: held(),
    trigger: <Button>Chia sẻ</Button>,
    ...props,
  };
  return (
    <>
      {createElement(Popover, all)}
      <Button>Sau</Button>
    </>
  );
}

/** A button of an app that takes no props, so nothing that a popover gives its button reaches the page. */
function Deaf(): ReactNode {
  return <button type="button">Chia sẻ</button>;
}

/** The button that opens the popover. */
function opener(): HTMLElement {
  return screen.getByRole("button", { name: "Chia sẻ" });
}

/**
 * Waits until `holds` is true: Ark UI moves the focus, and takes a
 * popover out of the page, a frame after what asked for it.
 */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** The popover, once it is open and the focus is in it. */
async function opened(): Promise<HTMLElement> {
  const box = await screen.findByRole("dialog");
  await until(
    () => box.contains(document.activeElement),
    "the focus is in the popover",
  );
  return box;
}

/** Waits until no popover is in the page. */
async function gone(): Promise<void> {
  await until(
    () => screen.queryByRole("dialog") === null,
    "the popover has left the page",
  );
}

/** Waits until `element` has the focus. */
async function focused(element: Element): Promise<void> {
  await until(
    () => document.activeElement === element,
    "the element has the focus",
  );
}

describe(Popover, () => {
  it("closed, shows its button, which says that it opens a dialog, and nothing else", () => {
    const { baseElement } = render(shared());

    expect(opener()).toHaveAttribute("aria-haspopup", "dialog");
    expect(opener()).toHaveAttribute("aria-expanded", "false");
    expect(opener()).toHaveAttribute("type", "button");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(baseElement).toHaveTextContent(/^Chia sẻSau$/u);
  });

  it("opened by a press, is a dialog that is not modal, named by its button, which says that it is open", async () => {
    expect.assertions(5);

    const user = setupUser();
    render(shared());

    await user.click(opener());
    const box = await opened();

    expect(box).toHaveAccessibleName("Chia sẻ");
    expect(box).not.toHaveAttribute("aria-modal");
    expect(opener()).toHaveAttribute("aria-expanded", "true");
    expect(opener()).toHaveAttribute("aria-controls", box.id);
    expect(box).toHaveTextContent("Người nhận chỉ nghe được.");
  });

  it.each([
    ["its label", {}, "Người nghe"],
    [
      "its title, over a label",
      { title: "Chia sẻ giọng đọc" },
      "Chia sẻ giọng đọc",
    ],
  ])(
    "is named by %s, and not by its button",
    async (_name: string, given: Given, name: string) => {
      expect.assertions(1);

      const user = setupUser();
      render(shared({ ...given, label: "Người nghe" }));

      await user.click(opener());

      await expect(opened()).resolves.toHaveAccessibleName(name);
    },
  );

  it("with a title and a description, is named by the title, a heading, and described by the description", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      shared({
        description: "Người nhận nghe được, và không sửa được.",
        title: "Chia sẻ giọng đọc",
      }),
    );

    await user.click(opener());
    const box = await opened();

    expect(box).toHaveAccessibleName("Chia sẻ giọng đọc");
    expect(box).toHaveAccessibleDescription(
      "Người nhận nghe được, và không sửa được.",
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Chia sẻ giọng đọc" }),
    ).toBeInTheDocument();
  });

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])("opens by %s on its button", async (_name: string, key: string) => {
    expect.assertions(1);

    const user = setupUser();
    render(shared());
    opener().focus();

    await user.keyboard(key);

    await expect(opened()).resolves.toBeVisible();
  });

  it("gives the focus to what the app names when it opens", async () => {
    expect.assertions(1);

    // A box, as a browser gives: jsdom gives none, and so counts no
    // control as one that is in sight.
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(1);
    const user = setupUser();
    render(
      shared({
        initialFocus: () => screen.getByRole("button", { name: "Gửi lời mời" }),
      }),
    );

    await user.click(opener());
    await opened();

    expect(screen.getByRole("button", { name: "Gửi lời mời" })).toHaveFocus();
  });

  it.each([
    ["Escape", "escape"],
    ["a press on its button", "button"],
  ] as const)(
    "closed by %s, leaves the page, and gives the focus back to its button",
    async (_name: string, way: "button" | "escape") => {
      expect.assertions(2);

      const user = setupUser();
      render(shared());
      await user.click(opener());
      await opened();
      const ways = {
        button: async (): Promise<void> => {
          await user.click(opener());
        },
        escape: async (): Promise<void> => {
          await user.keyboard("{Escape}");
        },
      };

      await ways[way]();
      await gone();
      await focused(opener());

      expect(opener()).toHaveAttribute("aria-expanded", "false");
      expect(document.body.children).toHaveLength(1);
    },
  );

  it("closed by a press beside it, leaves the page", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(shared());
    await user.click(opener());
    await opened();

    await user.click(document.documentElement);
    await gone();

    expect(opener()).toHaveAttribute("aria-expanded", "false");
    expect(document.body.children).toHaveLength(1);
  });

  it("stays open for a press in it", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(shared());
    await user.click(opener());
    const box = await opened();

    await user.click(screen.getByText("Người nhận chỉ nghe được."));
    await user.click(screen.getByRole("button", { name: "Gửi lời mời" }));

    expect(box).toBeVisible();
  });

  it("left to itself, tells the app each time it opens and closes, with whether it is open", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(shared({ onOpenChange }));

    await user.click(opener());
    await opened();
    await user.keyboard("{Escape}");
    await gone();

    expect(onOpenChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it("held by the app, shows what `open` says, and asks the app to close without closing itself", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    const { rerender } = render(shared({ onOpenChange, open: true }));
    const box = await screen.findByRole("dialog");
    box.focus();

    await user.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(box).toBeVisible();

    rerender(shared({ onOpenChange, open: false }));
    await gone();

    expect(opener()).toHaveAttribute("aria-expanded", "false");
  });

  it("stays open on an Escape that the app keeps for itself", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    const onEscapeKeyDown = vi.fn<OnEscapeKeyDown>((event: KeyboardEvent) => {
      event.preventDefault();
    });
    render(shared({ onEscapeKeyDown, onOpenChange }));
    await user.click(opener());
    await opened();

    await user.keyboard("{Escape}");
    await until(
      () => onEscapeKeyDown.mock.calls.length === 1,
      "the app has seen Escape",
    );

    expect(onEscapeKeyDown.mock.calls[0]?.[0]).toBeInstanceOf(KeyboardEvent);
    // Ark UI asks to close in the keydown that called the app, or never.
    expect(onOpenChange.mock.calls).toStrictEqual([[true]]);
  });

  it("closes on an Escape that the app sees and lets through", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    const onEscapeKeyDown = vi.fn<OnEscapeKeyDown>();
    render(shared({ onEscapeKeyDown, onOpenChange }));
    await user.click(opener());
    await opened();

    await user.keyboard("{Escape}");
    await gone();

    expect(onEscapeKeyDown).toHaveBeenCalledOnce();
    expect(onOpenChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it.each(["busy", "disabled"] as const)(
    "opens nothing from a button that is %s, by a press or by a key",
    async (state: "busy" | "disabled") => {
      expect.assertions(3);

      const user = setupUser();
      const onOpenChange = vi.fn<OnOpenChange>();
      const trigger = (
        <Button busy={state === "busy"} disabled={state === "disabled"}>
          Chia sẻ
        </Button>
      );
      render(shared({ onOpenChange, trigger }));

      await user.click(opener());
      // A disabled button takes no focus, and so no key.
      opener().focus();
      await user.keyboard("{Enter}");
      await user.keyboard(" ");

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(opener()).toHaveAttribute("aria-expanded", "false");
      expect(onOpenChange).not.toHaveBeenCalled();
    },
  );

  it("wears the classes of its recipe, at its size, at the end of the page, with the app's own after those of the box", async () => {
    expect.assertions(5);

    const user = setupUser();
    const { baseElement, container } = render(
      shared({
        className: "min-h-40",
        description: "Người nhận nghe được.",
        size: "lg",
        title: "Chia sẻ giọng đọc",
      }),
    );
    const classNames = popoverRecipe({
      classNames: { content: "min-h-40" },
      size: "lg",
    });

    await user.click(opener());
    const box = await opened();

    expect(box.className).toBe(classNames.content);
    expect(box.parentElement?.className).toBe(classNames.positioner);
    expect(box.parentElement?.parentElement).toBe(baseElement);
    expect(container).not.toContainElement(box);

    expect(unnamedParts(classNames)).toStrictEqual([]);
  });

  it("has an arrow, and with arrow={false} none, and wears the classes of its padding", async () => {
    expect.assertions(3);

    const user = setupUser();
    const { rerender } = render(shared({ title: "Chia sẻ giọng đọc" }));
    await user.click(opener());
    const box = await opened();

    expect(box.querySelectorAll("[data-part='arrow']")).toHaveLength(1);

    rerender(
      shared({ arrow: false, padding: "none", title: "Chia sẻ giọng đọc" }),
    );

    expect(box.querySelectorAll("[data-part='arrow']")).toHaveLength(0);
    expect(box.querySelector("[data-part='body']")?.className).toBe(
      popoverRecipe({ padding: "none" }).body,
    );
  });

  it("with no title and no description, has no heading", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(shared());

    await user.click(opener());
    const box = await opened();

    expect(box.querySelector("[data-part='heading']")).toBeNull();
    expect(box).not.toHaveAttribute("aria-describedby");
  });

  it("hands the app's ref and id to the box, which its button says it opens", async () => {
    expect.assertions(4);

    const user = setupUser();
    const ref = createRef<HTMLDivElement>();
    render(shared({ id: "chia-se", ref, title: "Chia sẻ giọng đọc" }));

    expect(ref.current).toBeNull();

    await user.click(opener());
    const box = await opened();

    expect(ref.current).toBe(box);
    expect(box).toHaveAttribute("id", "chia-se");
    expect(opener()).toHaveAttribute("aria-controls", "chia-se");
  });

  it("hands the app's data attributes to the box, under its own", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(
      shared({
        "data-part": "của-app",
        "data-state": "của-app",
        "data-testid": "chia-sẻ",
      }),
    );

    await user.click(opener());
    const box = await opened();

    expect(box).toHaveAttribute("data-testid", "chia-sẻ");
    expect(box).toHaveAttribute("data-part", "content");
    expect(box).toHaveAttribute("data-state", "open");
    expect(unnamedParts(popoverRecipe())).not.toContain("content");
  });

  it.each([
    [
      "has an id of its own",
      <button id="cua-app" key="id" type="button">
        Chia sẻ
      </button>,
    ],
    ["does not hand on the props it is given", <Deaf key="deaf" />],
  ] as const)(
    "warns in development of a button that %s, which it cannot find",
    (_name: string, trigger: PopoverProps["trigger"]) => {
      render(shared({ trigger }));

      expectLogged(
        "warn",
        /^Gốm: the trigger of a Popover did not take the props that the Popover gave it/u,
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    },
  );

  it("warns in development of a button that is a Fragment, as React does", () => {
    render(
      shared({
        trigger: (
          <>
            <button type="button">Chia sẻ</button>
            <span>giọng đọc</span>
          </>
        ),
      }),
    );

    expectLogged(
      "error",
      /^Invalid prop `[\w-]+` supplied to `React.Fragment`/u,
    );
    expectLogged(
      "warn",
      /^Gốm: the trigger of a Popover did not take the props that the Popover gave it/u,
    );

    expect(opener()).not.toHaveAttribute("aria-haspopup");
  });

  it("takes the two halves of its props, which an app's own component is typed with", () => {
    /** What a component of an app that wraps a Popover takes: all but its button, with the rule of `open`. */
    type Wrapped = Omit<PopoverBaseProps, "trigger"> & PopoverOpenProps;
    const wrapped: Wrapped = {
      children: "Người nhận chỉ nghe được.",
      onOpenChange: vi.fn<OnOpenChange>(),
      open: false,
    };
    const whole: PopoverProps = {
      ...wrapped,
      trigger: <Button>Chia sẻ</Button>,
    };
    // @ts-expect-error The rule of `open` holds for a component typed with the halves too.
    const stuck: Wrapped = { children: "Người nhận", open: true };

    render(createElement(Popover, whole));

    expect([stuck.open, opener()]).toStrictEqual([true, opener()]);
  });

  it("does not compile with open and no onOpenChange, which would leave it open for good", () => {
    const stuck = (
      // @ts-expect-error An app that holds `open` is told when to change it.
      <Popover open trigger={<Button>Chia sẻ</Button>}>
        Người nhận chỉ nghe được.
      </Popover>
    );
    const told = (
      <Popover
        onOpenChange={vi.fn<OnOpenChange>()}
        trigger={<Button>Mở</Button>}
      >
        Người nhận chỉ nghe được.
      </Popover>
    );

    expect([stuck, told]).toHaveLength(2);
  });
});
