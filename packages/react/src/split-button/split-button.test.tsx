import { Menu, MenuItem } from "#src/menu/menu.entry.ts";
import type { ReactElement, ReactNode, SyntheticEvent } from "react";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { SplitButton, splitButtonRecipe } from "./split-button.entry.ts";
import { Popover } from "#src/popover/popover.entry.ts";
import type { SplitButtonProps } from "./split-button.entry.ts";
import { Toolbar } from "#src/toolbar/toolbar.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Its colors, its measures, the line between its buttons and where the
// menu stands are tested in a browser
// (`apps/site/browser/split-button.test.ts`): jsdom lays nothing out.

function share(): void {
  // Nothing is shared: what an item does is Menu's to test.
}

/** The other ways to share, in a menu. */
function menu(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Menu align="end" trigger={trigger}>
      <MenuItem onSelect={share}>Mã QR</MenuItem>
    </Menu>
  );
}

/** The settings of the link, in a popover. */
function popover(trigger: Readonly<ReactElement>): ReactNode {
  return (
    <Popover title="Liên kết" trigger={trigger}>
      <p>Chỉ xem</p>
    </Popover>
  );
}

/** A split button that copies a link, with `props` over its own. */
function sharing(props?: Partial<SplitButtonProps>): ReactNode {
  const all: SplitButtonProps = {
    children: "Sao chép",
    more: menu,
    moreLabel: "Cách chia sẻ khác",
    ...props,
  };
  return createElement(SplitButton, all);
}

/** The button of the main action. */
function action(): HTMLElement {
  return screen.getByRole("button", { name: "Sao chép" });
}

/** The button that opens the menu or the popover. */
function more(): HTMLElement {
  return screen.getByRole("button", { name: "Cách chia sẻ khác" });
}

describe("a SplitButton", () => {
  it("is two buttons, each with a name of its own, and submits nothing", () => {
    render(sharing());

    expect(screen.getAllByRole("button")).toStrictEqual([action(), more()]);
    expect(action()).toHaveAttribute("type", "button");
    expect(more()).toHaveAttribute("type", "button");
  });

  it("says that the second button opens a menu, closed at first, and reads its name once", () => {
    render(sharing());

    expect(more()).toHaveAttribute("aria-haspopup", "menu");
    expect(more()).toHaveAttribute("aria-expanded", "false");
    expect(more()).toHaveAccessibleDescription("");
  });

  it.each([
    {},
    { size: "sm", variant: "primary" },
    { className: "w-full", size: "compact", variant: "outline" },
  ] as const)(
    "with %o carries each part by its name, in the classes of its recipe",
    (props: Pick<SplitButtonProps, "className" | "size" | "variant">) => {
      render(sharing(props));

      expect(
        unnamedParts(
          splitButtonRecipe({
            classNames: { root: props.className },
            size: props.size,
            variant: props.variant,
          }),
        ),
      ).toStrictEqual([]);
    },
  );

  it("does its main action on a click, and opens nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onClick = vi.fn<() => void>();
    render(sharing({ onClick }));

    await user.click(action());

    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens its menu from the second button, named by it, and does not do the main action", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onClick = vi.fn<() => void>();
    render(sharing({ onClick }));

    await user.click(more());

    expect(
      screen.getByRole("menu", { name: "Cách chia sẻ khác" }),
    ).toBeInTheDocument();
    expect(more()).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");

    expect(more()).toHaveFocus();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("opens a popover as well", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(sharing({ more: popover }));

    expect(more()).toHaveAttribute("aria-haspopup", "dialog");

    await user.click(more());
    const box = await screen.findByRole("dialog", { name: "Liên kết" });

    // The focus goes into it a frame later.
    await waitFor(() => {
      expect(box.contains(document.activeElement)).toBe(true);
    });
  });

  it("shows the name of the second button in a tooltip on keyboard focus, which is read once", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(sharing());

    await user.tab();

    expect(action()).toHaveFocus();

    await user.tab();

    expect(more()).toHaveFocus();
    expect(document.querySelector("[role='tooltip']")).toHaveTextContent(
      "Cách chia sẻ khác",
    );
    // Its name, which a screen reader has read already.
    expect(more()).toHaveAccessibleDescription("");
  });

  it("ignores the main action while busy, keeps its focus, and still opens the menu", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onClick = vi.fn<() => void>();
    render(sharing({ busy: true, onClick }));

    await user.tab();
    await user.keyboard("{Enter}");

    expect(action()).toHaveFocus();
    expect(action()).toHaveAttribute("aria-disabled", "true");
    expect(onClick).not.toHaveBeenCalled();
    expect(more()).not.toHaveAttribute("aria-disabled");

    await user.click(more());

    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("disables both buttons", () => {
    render(sharing({ disabled: true }));

    expect(action()).toBeDisabled();
    expect(more()).toBeDisabled();
  });

  it.each([
    [false, 1],
    [true, 0],
  ])(
    "as a submit button that is busy: %s, submits its form %i times",
    async (busy: boolean, times: number) => {
      expect.assertions(1);

      const user = setupUser();
      const onSubmit = vi.fn<() => void>();
      render(
        <form
          onSubmit={(event: SyntheticEvent) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          {sharing({ busy, type: "submit" })}
        </form>,
      );

      action().focus();
      await user.keyboard("{Enter}");
      await user.click(more());

      expect(onSubmit).toHaveBeenCalledTimes(times);
    },
  );

  it("gives the main button to a ref with the app's id, and writes data attributes on the root", () => {
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      sharing({
        "data-part": "cua-app",
        "data-testid": "chia-se",
        id: "sao-chep",
        ref,
      }),
    );
    const root = container.firstElementChild;

    expect(ref.current).toBe(action());
    expect(action()).toHaveAttribute("id", "sao-chep");
    expect(root).toHaveAttribute("data-testid", "chia-se");
    expect(root).toHaveAttribute("data-part", "root");
  });

  it("is two tools of a toolbar, which the arrows move between", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Toolbar label="Chia sẻ">{sharing()}</Toolbar>);

    await user.tab();

    expect(action()).toHaveFocus();

    await user.keyboard("{ArrowRight}");

    expect(more()).toHaveFocus();
  });
});
