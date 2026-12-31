import {
  CommandPalette,
  commandPaletteRecipe,
} from "./command-palette.entry.ts";
import type {
  CommandPaletteItem,
  CommandPaletteItemGroup,
  CommandPaletteProps,
} from "./command-palette.entry.ts";
import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "#src/button/button.tsx";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Where the window stands, how it looks, where Tab goes, and what a
// dialog that a command opens does to the focus, are tested in a browser
// (`apps/site/browser/command-palette.test.ts`): jsdom lays nothing out.

type Run = (value: string) => void;

/** Commands in two groups, the first of which cannot be selected. `run` hears of each by its value. */
function commandsOf(run: Run): readonly CommandPaletteItemGroup[] {
  function command(value: string, label: string): CommandPaletteItem {
    return {
      label,
      onSelect: (): void => {
        run(value);
      },
      value,
    };
  }
  return [
    {
      items: [
        { ...command("khoa", "Khoá dự án"), disabled: true },
        command("moi", "Tạo dự án mới"),
        {
          ...command("nguoi", "Mời người"),
          description: "Trong nhóm",
          icon: <svg />,
          shortcut: ["⌘", "I"],
        },
      ],
      label: "Dự án",
    },
    {
      items: [{ ...command("toi", "Giao diện tối"), keywords: ["theme"] }],
      label: "Giao diện",
    },
  ];
}

/** What a palette of these tests takes: each of its props but those that the tests hold. */
type HeldProps = Partial<CommandPaletteProps>;

/** A palette that an app holds, behind the button that opens it. */
function Held(props: HeldProps): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở
      </Button>
      <CommandPalette
        closeLabel="Đóng"
        data-part={props["data-part"]}
        data-testid={props["data-testid"]}
        emptyText="Không có lệnh nào"
        filter={props.filter}
        finalFocus={props.finalFocus}
        footer={props.footer}
        id={props.id}
        items={props.items ?? []}
        label="Chạy lệnh"
        loadingText={props.loadingText}
        onOpenChange={(next: boolean) => {
          setOpen(next);
          props.onOpenChange?.(next);
        }}
        onQueryChange={props.onQueryChange}
        open={open}
        ref={props.ref}
        resultsText={(count: number) => `${count} lệnh`}
      />
    </>
  );
}

function input(): HTMLElement {
  return screen.getByRole("combobox", { name: "Chạy lệnh" });
}

/** The words of the items in the list, in their order. */
function shown(): readonly (string | null)[] {
  return screen
    .queryAllByRole("option")
    .map((option: Element) => option.textContent);
}

/** The item that the input says is active, or nothing when none is. */
function active(): Element | undefined {
  const id = input().getAttribute("aria-activedescendant") ?? "";
  return document.querySelector(`[id="${id}"]`) ?? undefined;
}

/** Waits until `holds` is true: Ark UI moves the focus, and draws, a frame after what asked for it. */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until the item whose words start with `label` is active. */
async function activeIs(label: string): Promise<void> {
  await until(
    () => active()?.textContent.startsWith(label) === true,
    `${label} is active`,
  );
}

/** Waits until no item is active. */
async function noneIsActive(): Promise<void> {
  await until(() => active() === undefined, "no item is active");
}

/** Waits until the palette has left the page. */
async function gone(): Promise<void> {
  await until(
    () => screen.queryByRole("dialog") === null,
    "the palette is gone",
  );
}

/** What is read of a mock: how often it was called. */
interface Heard {
  readonly mock: { readonly calls: readonly unknown[] };
}

/** Waits until `run` has heard of a command, which runs after the palette has left the page. */
async function ran(run: Heard): Promise<void> {
  await until(() => run.mock.calls.length > 0, "the command runs");
}

/** Lets `ms` pass on the faked clock, with what it draws. */
async function pass(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

/**
 * Opens the palette by its button, and presses its input. Ark UI gives
 * the focus only to what it can see, and jsdom lays nothing out: that the
 * input has it from the start is tested in a browser. A press before the
 * window holds the focus, a frame after it opens, would have it return to
 * the input when the palette closes.
 */
async function opened(user: ReturnType<typeof setupUser>): Promise<void> {
  await user.click(screen.getByRole("button", { name: "Mở" }));
  await until(
    () => document.activeElement?.closest('[role="dialog"]') !== null,
    "the window holds the focus",
  );
  await user.click(input());
}

/** Draws a palette of `props`, opened. */
async function openWith(
  props: HeldProps,
): Promise<ReturnType<typeof setupUser>> {
  const user = setupUser();
  render(createElement(Held, props));
  await opened(user);
  return user;
}

describe(CommandPalette, () => {
  it("is not in the page while it is closed", () => {
    render(<Held items={commandsOf(vi.fn<Run>())} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("opens as a dialog whose input has the focus and controls a list, all three named by the label, with every item and the first one that can be selected active", async () => {
    expect.assertions(5);

    await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");
    const list = screen.getByRole("listbox", { name: "Chạy lệnh" });

    expect(screen.getByRole("dialog", { name: "Chạy lệnh" })).toHaveAttribute(
      "aria-modal",
      "true",
    );
    expect(input()).toHaveAttribute("aria-controls", list.id);
    expect(input()).toHaveAttribute("aria-expanded", "true");
    expect(input()).toHaveAttribute("aria-autocomplete", "list");
    expect(shown()).toHaveLength(4);
  });

  it("says which item is active, as the only one that is selected, and names a group by its heading", async () => {
    expect.assertions(3);

    await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");

    expect(active()).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByRole("option", { selected: true })).toHaveLength(1);
    expect(screen.getByRole("group", { name: "Giao diện" })).toHaveTextContent(
      "Giao diện tối",
    );
  });

  it("carries each part by its name", async () => {
    expect.assertions(2);

    const user = await openWith({
      footer: "Gõ không cần dấu",
      items: commandsOf(vi.fn<Run>()),
    });
    await user.keyboard("nguoi");
    await activeIs("Mời người");

    expect(unnamedParts(commandPaletteRecipe())).toStrictEqual(["empty"]);

    await user.keyboard("zz");
    await screen.findByText("Không có lệnh nào");

    expect(document.querySelector('[data-part="empty"]')).toHaveClass(
      commandPaletteRecipe().empty,
    );
  });

  it("reads an item by its label and its description, and not by its keys", async () => {
    expect.assertions(1);

    await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");

    expect(
      screen.getByRole("option", { name: /^Mời người\s*Trong nhóm$/u }),
    ).toHaveTextContent("⌘I");
  });

  it("typed in, shows the best match first and makes it active, and Enter closes the palette, gives the focus back, and only then runs it, once", async () => {
    expect.assertions(5);

    const run = vi.fn<Run>();
    const seen: unknown[] = [];
    const user = await openWith({
      items: commandsOf((value: string) => {
        run(value);
        seen.push(document.activeElement?.textContent);
      }),
      onOpenChange: (open: boolean) => {
        seen.push(open);
      },
    });

    await user.keyboard("mời");
    await activeIs("Mời người");

    expect(shown()).toHaveLength(2);
    expect(document.querySelector("mark")).toHaveTextContent("Mời");

    await user.keyboard("{Enter}");
    await gone();
    await ran(run);

    expect(run).toHaveBeenCalledExactlyOnceWith("nguoi");
    expect(seen).toStrictEqual([false, "Mở"]);
    expect(screen.getByRole("button", { name: "Mở" })).toHaveFocus();
  });

  it("runs what the app found by an Enter pressed at once after the last letter", async () => {
    expect.assertions(1);

    const run = vi.fn<Run>();
    const commands = commandsOf(run);
    const user = setupUser();
    const { rerender } = render(
      <Held filter="none" items={commands.slice(0, 1)} />,
    );
    await opened(user);
    await activeIs("Tạo dự án mới");

    fireEvent.change(input(), { target: { value: "x" } });
    rerender(<Held filter="none" items={commands.slice(1)} />);
    fireEvent.keyDown(input(), { key: "Enter" });
    await gone();
    await ran(run);

    expect(run).toHaveBeenCalledExactlyOnceWith("toi");
  });

  it("runs the best match by an Enter pressed at once after the last letter", async () => {
    expect.assertions(1);

    const run = vi.fn<Run>();
    await openWith({ items: commandsOf(run) });

    fireEvent.change(input(), { target: { value: "theme" } });
    fireEvent.keyDown(input(), { key: "Enter" });
    await gone();
    await ran(run);

    expect(run).toHaveBeenCalledExactlyOnceWith("toi");
  });

  it("moves with the arrows past what cannot be selected and around the ends, and with Home and End to the ends", async () => {
    expect.assertions(1);

    const user = await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");

    await user.keyboard("{ArrowUp}");
    await activeIs("Giao diện tối");
    await user.keyboard("{ArrowDown}");
    await activeIs("Tạo dự án mới");
    await user.keyboard("{End}");
    await activeIs("Giao diện tối");
    await user.keyboard("{Home}");
    await activeIs("Tạo dự án mới");

    expect(input()).toHaveFocus();
  });

  it("goes back to the best match when the text changes, and when it is emptied", async () => {
    expect.assertions(1);

    const user = await openWith({ items: commandsOf(vi.fn<Run>()) });
    await user.keyboard("a");
    await user.keyboard("{ArrowDown}");
    await activeIs("Giao diện tối");

    await user.keyboard("{Backspace}");
    await activeIs("Tạo dự án mới");

    expect(shown()).toHaveLength(4);
  });

  it("runs the item that a person presses, and nothing for one that is disabled", async () => {
    expect.assertions(3);

    const run = vi.fn<Run>();
    const user = await openWith({ items: commandsOf(run) });
    const disabled = screen.getByRole("option", { name: "Khoá dự án" });

    expect(disabled).toHaveAttribute("aria-disabled", "true");

    await user.click(disabled);

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("option", { name: "Giao diện tối" }));
    await gone();
    await ran(run);

    expect(run).toHaveBeenCalledExactlyOnceWith("toi");
  });

  it("does nothing on Enter when nothing matches, and says so", async () => {
    expect.assertions(4);

    const user = await openWith({ items: commandsOf(vi.fn<Run>()) });
    await user.keyboard("zz");

    expect(screen.getByText("Không có lệnh nào")).toBeInTheDocument();
    expect(input()).toHaveAttribute("aria-expanded", "false");

    await noneIsActive();

    expect(input()).not.toHaveAttribute("aria-activedescendant");

    await user.keyboard("{Enter}");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("leaves the keys to an input method while it writes a word", async () => {
    expect.assertions(1);

    await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");

    fireEvent.keyDown(input(), { isComposing: true, key: "Enter" });

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does nothing for an Enter that is held, which may be the one that opened it", async () => {
    expect.assertions(1);

    await openWith({ items: commandsOf(vi.fn<Run>()) });
    await activeIs("Tạo dự án mới");

    fireEvent.keyDown(input(), { key: "Enter", repeat: true });

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it.each([
    [
      "Escape",
      async (user: ReturnType<typeof setupUser>): Promise<void> => {
        await user.keyboard("{Escape}");
      },
    ],
    [
      "its close button",
      async (user: ReturnType<typeof setupUser>): Promise<void> => {
        await user.click(screen.getByRole("button", { name: "Đóng" }));
      },
    ],
  ])(
    "closed by %s, tells the app once, drops what was typed, runs nothing, and opens empty again",
    async (
      _way: string,
      close: (user: ReturnType<typeof setupUser>) => Promise<void>,
    ) => {
      expect.assertions(4);

      const run = vi.fn<Run>();
      const onOpenChange = vi.fn<(open: boolean) => void>();
      const onQueryChange = vi.fn<(text: string) => void>();
      const user = await openWith({
        items: commandsOf(run),
        onOpenChange,
        onQueryChange,
      });
      await user.keyboard("ta");
      await close(user);
      await gone();

      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
      expect(onQueryChange.mock.calls).toStrictEqual([["t"], ["ta"], [""]]);

      await opened(user);

      expect(input()).toHaveValue("");
      expect(run).not.toHaveBeenCalled();
    },
  );

  it("draws an item that leads somewhere as a link, which a press follows and Enter too", async () => {
    expect.assertions(4);

    const user = await openWith({
      items: [{ href: "#cai-dat", label: "Cài đặt", value: "cai-dat" }],
    });
    const link = screen.getByRole("option", { name: "Cài đặt" });

    expect(link).toHaveAttribute("href", "#cai-dat");

    await user.click(link);
    await gone();

    expect(location.hash).toBe("#cai-dat");

    location.hash = "";
    await opened(user);
    await activeIs("Cài đặt");
    await user.keyboard("{Enter}");
    await gone();

    expect(location.hash).toBe("#cai-dat");
    expect(document.querySelector("a")).toBeNull();
  });

  it("leaves a link to the app that takes it, and to the browser when the press asks for another tab, which leaves the palette open", async () => {
    expect.assertions(5);

    const run = vi.fn<Run>();
    const user = await openWith({
      items: [
        {
          href: "#cai-dat",
          label: "Cài đặt",
          onSelect: (): void => {
            run("cai-dat");
          },
          value: "cai-dat",
        },
      ],
    });
    location.hash = "";
    const link = screen.getByRole("option", { name: "Cài đặt" });

    // The browser is left to follow it, which jsdom does in this tab.
    fireEvent.click(link, { metaKey: true });
    await until(() => location.hash === "#cai-dat", "the link is followed");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(run).not.toHaveBeenCalled();

    location.hash = "";
    await user.click(link);
    await gone();
    await ran(run);

    expect(run).toHaveBeenCalledExactlyOnceWith("cai-dat");
    expect(location.hash).toBe("");
    expect(screen.getByRole("button", { name: "Mở" })).toHaveFocus();
  });

  it("draws a link that is disabled as no link", async () => {
    expect.assertions(1);

    await openWith({
      items: [
        { disabled: true, href: "#kho", label: "Kho", value: "kho" },
        { href: "#nha", label: "Nhà", value: "nha" },
      ],
    });
    await activeIs("Nhà");

    expect(screen.getByRole("option", { name: "Kho" })).not.toHaveAttribute(
      "href",
    );
  });

  it("with no filter, shows what the app passes, in its order, and has no active item while the app fetches more", async () => {
    expect.assertions(3);

    const items = commandsOf(vi.fn<Run>());
    const user = setupUser();
    const { rerender } = render(<Held filter="none" items={items} />);
    await opened(user);
    await user.keyboard("mời");
    await activeIs("Tạo dự án mới");

    expect(shown()).toHaveLength(4);

    rerender(<Held filter="none" items={items} loadingText="Đang tìm…" />);
    await noneIsActive();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(input()).not.toHaveAttribute("aria-activedescendant");

    rerender(<Held filter="none" items={items} />);
    await activeIs("Tạo dự án mới");
  });

  it("says that it loads in place of the list, and in the sign of the search once the list has an item", async () => {
    expect.assertions(3);

    const user = setupUser();
    const { rerender } = render(<Held loadingText="Đang tìm…" />);
    await opened(user);
    const icon = document.querySelector('[data-part="icon"]');

    expect(screen.getByText("Đang tìm…")).toBeInTheDocument();
    expect(icon?.querySelector("circle")).toBeInTheDocument();

    rerender(<Held items={commandsOf(vi.fn<Run>())} loadingText="Đang tìm…" />);

    expect(screen.queryByText("Đang tìm…")).not.toBeInTheDocument();

    await user.keyboard("{Escape}");
    await gone();
  });

  it("says how many items a text found once the user has stopped typing, and that it found none", async () => {
    expect.assertions(4);

    vi.useFakeTimers();
    const user = setupUser();
    render(<Held items={commandsOf(vi.fn<Run>())} />);
    await user.click(screen.getByRole("button", { name: "Mở" }));
    fireEvent.change(input(), { target: { value: "du an" } });
    await pass(999);

    expect(said("polite")).toStrictEqual([]);

    await pass(1 + READY_AFTER_MS);

    expect(said("polite")).toStrictEqual(["2 lệnh"]);
    // Ark UI has a region of its own, which would say it in English.
    expect(
      [...document.querySelectorAll('[data-scope="combobox"] [aria-live]')]
        .map((region: Element) => region.textContent)
        .join(""),
    ).toBe("");

    fireEvent.change(input(), { target: { value: "zz" } });
    await pass(1000);

    expect(said("polite")).toContain("Không có lệnh nào");
  });

  it("gives its id and its ref to the input, and its data attributes to the window under its own", async () => {
    expect.assertions(4);

    const ref = createRef<HTMLInputElement>();
    await openWith({
      "data-part": "khac",
      "data-testid": "bang-lenh",
      id: "tim",
      ref,
    });

    expect(input()).toHaveAttribute("id", "tim");
    expect(ref.current).toBe(input());
    expect(screen.getByTestId("bang-lenh")).toBe(screen.getByRole("dialog"));
    expect(screen.getByRole("dialog")).toHaveAttribute("data-part", "content");
  });

  it("gives the focus to what the app says when it closes", async () => {
    expect.assertions(1);

    render(<button type="button">Khác</button>);
    const other = screen.getByRole("button", { name: "Khác" });
    const user = await openWith({ finalFocus: () => other });
    await user.keyboard("{Escape}");
    await gone();
    await until(() => document.activeElement === other, "it has the focus");

    expect(other).toHaveFocus();
  });
});
