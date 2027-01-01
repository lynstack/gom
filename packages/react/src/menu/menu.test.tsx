import { act, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { createRef } from "react";
import { expectLogged } from "@gom/vitest-config/log";
import { setupUser } from "@gom/vitest-config/user";

import {
  ContextMenu,
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  menuRecipe,
} from "./menu.entry.ts";
import { Button } from "#src/button/button.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnSelect = () => void;
type OnOpenChange = (open: boolean) => void;
type OnValueChange = (value: string) => void;
type OnCheckedChange = (checked: boolean) => void;
type OnFollow = (href: string) => void;

// Where the list stands, what the pointer does over it, and how it looks
// are tested in a browser (`apps/site/browser/menu.test.ts`): jsdom
// lays nothing out.

/** A menu of these tests, opened by the button named "Tùy chọn". */
function menuOf(
  items: ReactNode,
  finalFocus?: () => HTMLElement | null,
): ReactNode {
  return (
    <Menu finalFocus={finalFocus} trigger={<Button>Tùy chọn</Button>}>
      {items}
    </Menu>
  );
}

/** Three things to do, the second of which cannot be done yet. */
function actions(onSelect: OnSelect = vi.fn<OnSelect>()): ReactNode {
  return (
    <>
      <MenuItem onSelect={onSelect}>Đổi tên</MenuItem>
      <MenuItem disabled onSelect={onSelect}>
        Tải xuống
      </MenuItem>
      <MenuItem onSelect={onSelect} variant="destructive">
        Xóa giọng đọc
      </MenuItem>
    </>
  );
}

/** Two languages to choose among, under a heading, of which Vietnamese holds. */
function languages(
  onValueChange: OnValueChange = vi.fn<OnValueChange>(),
): ReactNode {
  return (
    <MenuRadioGroup label="Ngôn ngữ" onValueChange={onValueChange} value="vi">
      <MenuRadioItem value="vi">Tiếng Việt</MenuRadioItem>
      <MenuRadioItem value="en">English</MenuRadioItem>
    </MenuRadioGroup>
  );
}

/** An item that opens a menu of more, which holds one thing to do. */
function folders(onSelect: OnSelect = vi.fn<OnSelect>()): ReactNode {
  return (
    <>
      <MenuItem onSelect={vi.fn<OnSelect>()}>Đổi tên</MenuItem>
      <MenuSub label="Chuyển vào thư mục">
        <MenuItem onSelect={onSelect}>Dùng chung</MenuItem>
      </MenuSub>
    </>
  );
}

/** A button of an app that takes no props, so nothing that a menu gives its button reaches the page. */
function Deaf(): ReactNode {
  return <button type="button">Tùy chọn</button>;
}

/** What `element` carries of an app's `data-testid`, of its name as a part, and of its state. */
function signsOf(element: Element | null): readonly (string | undefined)[] {
  return ["data-testid", "data-part", "data-state"].map(
    (name: string) => element?.getAttribute(name) ?? undefined,
  );
}

/** The button that opens the menu. */
function opener(): HTMLElement {
  return screen.getByRole("button", { name: "Tùy chọn" });
}

/**
 * Waits until `holds` is true: Ark UI moves the focus, and takes a menu
 * out of the page, a frame after what asked for it.
 */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until `element` has the focus. */
async function focused(element: Element): Promise<void> {
  await until(
    () => document.activeElement === element,
    "the element has the focus",
  );
}

/** The menu named `name`, once it is open and has the focus. */
async function opened(name = "Tùy chọn"): Promise<HTMLElement> {
  const menu = await screen.findByRole("menu", { name });
  await focused(menu);
  return menu;
}

/** Waits until no menu is in the page. */
async function gone(): Promise<void> {
  await until(
    () => screen.queryByRole("menu") === null,
    "the menu has left the page",
  );
}

/** The words of the item of `menu` that has the focus, or nothing when none has. */
function itemWithFocus(menu: Element): string | undefined {
  const id = menu.getAttribute("aria-activedescendant");
  const item = id === null ? undefined : document.querySelector(`[id="${id}"]`);
  return item?.textContent;
}

describe(Menu, () => {
  it("closed, shows its button, which says that it opens a menu, and nothing else", () => {
    const { baseElement } = render(menuOf(actions()));

    expect(opener()).toHaveAttribute("aria-haspopup", "menu");
    expect(opener()).toHaveAttribute("aria-expanded", "false");
    expect(opener()).toHaveAttribute("type", "button");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(baseElement).toHaveTextContent(/^Tùy chọn$/u);
  });

  it("opened by a press, is a menu named by its button, which says that it is open, and no item has the focus", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(menuOf(actions()));

    await user.click(opener());
    const menu = await opened();

    expect(opener()).toHaveAttribute("aria-expanded", "true");
    expect(opener()).toHaveAttribute("aria-controls", menu.id);
    expect(menu).toHaveFocus();
    expect(itemWithFocus(menu)).toBeUndefined();
  });

  it("holds its items in their order, and says which one cannot be done", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(menuOf(actions()));

    await user.click(opener());
    const items = within(await opened()).getAllByRole("menuitem");

    expect(items.map((item: Element) => item.textContent)).toStrictEqual([
      "Đổi tên",
      "Tải xuống",
      "Xóa giọng đọc",
    ]);
    expect(
      items.map(
        (item: Element) => item.getAttribute("aria-disabled") === "true",
      ),
    ).toStrictEqual([false, true, false]);
  });

  it("does the item that a person presses, once, then leaves the page and gives the focus back to its button", async () => {
    expect.assertions(4);

    const user = setupUser();
    const rename = vi.fn<OnSelect>();
    const remove = vi.fn<OnSelect>();
    render(
      menuOf(
        <>
          <MenuItem onSelect={rename}>Đổi tên</MenuItem>
          <MenuItem onSelect={remove}>Xóa giọng đọc</MenuItem>
        </>,
      ),
    );
    await user.click(opener());
    await opened();

    await user.click(screen.getByRole("menuitem", { name: "Đổi tên" }));
    await gone();
    await focused(opener());

    expect(rename).toHaveBeenCalledExactlyOnceWith();
    expect(remove).not.toHaveBeenCalled();
    expect(opener()).toHaveAttribute("aria-expanded", "false");
    expect(document.body.children).toHaveLength(1);
  });

  it.each([
    ["Escape", "escape"],
    ["a press beside it", "beside"],
    ["a press on its button", "button"],
  ] as const)(
    "closed by %s, does nothing, leaves the page, and gives the focus back to its button",
    async (_name: string, way: "beside" | "button" | "escape") => {
      expect.assertions(3);

      const user = setupUser();
      const onSelect = vi.fn<OnSelect>();
      render(menuOf(actions(onSelect)));
      await user.click(opener());
      await opened();
      const ways = {
        beside: async (): Promise<void> => {
          await user.click(document.documentElement);
        },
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

      expect(onSelect).not.toHaveBeenCalled();
      expect(opener()).toHaveAttribute("aria-expanded", "false");
      expect(document.body.children).toHaveLength(1);
    },
  );

  it.each([
    ["Enter", "{Enter}", "Đổi tên"],
    ["Space", " ", "Đổi tên"],
    ["the down arrow", "{ArrowDown}", "Đổi tên"],
    ["the up arrow", "{ArrowUp}", "Xóa giọng đọc"],
  ])(
    "opened by %s on its button, has the focus on %s's item",
    async (_name: string, key: string, item: string) => {
      expect.assertions(1);

      const user = setupUser();
      render(menuOf(actions()));
      opener().focus();

      await user.keyboard(key);
      const menu = await opened();
      await until(
        () => itemWithFocus(menu) !== undefined,
        "an item has the focus",
      );

      expect(itemWithFocus(menu)).toBe(item);
    },
  );

  it("moves by the arrows over a disabled item, stops at each end, and goes to an end by Home and End, and to an item by its first letter", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(
      menuOf(
        <>
          {actions()}
          <MenuItem onSelect={vi.fn<OnSelect>()}>Nhân bản</MenuItem>
        </>,
      ),
    );
    opener().focus();
    await user.keyboard("{Enter}");
    const menu = await opened();
    const after = async (key: string): Promise<string | undefined> => {
      await user.keyboard(key);
      return itemWithFocus(menu);
    };

    expect([
      await after("{ArrowDown}"),
      await after("{End}"),
      await after("{ArrowDown}"),
      await after("{Home}"),
      await after("{ArrowUp}"),
      await after("x"),
    ]).toStrictEqual([
      "Xóa giọng đọc",
      "Nhân bản",
      "Nhân bản",
      "Đổi tên",
      "Đổi tên",
      "Xóa giọng đọc",
    ]);
  });

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])(
    "does the item that has the focus by %s, and closes",
    async (_name: string, key: string) => {
      expect.assertions(1);

      const user = setupUser();
      const onSelect = vi.fn<OnSelect>();
      render(menuOf(<MenuItem onSelect={onSelect}>Đổi tên</MenuItem>));
      opener().focus();
      await user.keyboard("{ArrowDown}");
      const menu = await opened();
      await until(
        () => itemWithFocus(menu) !== undefined,
        "an item has the focus",
      );

      await user.keyboard(key);
      await gone();

      expect(onSelect).toHaveBeenCalledExactlyOnceWith();
    },
  );

  it("keeps the focus in the menu, open, when a person presses Tab", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <>
        {menuOf(actions())}
        <button type="button">Sau</button>
      </>,
    );
    await user.click(opener());
    const menu = await opened();

    await user.tab();

    expect(menu).toHaveFocus();
    expect(menu).toBeVisible();
  });

  it.each(["busy", "disabled"] as const)(
    "opens nothing from a button that is %s, by a press or by a key",
    async (state: "busy" | "disabled") => {
      expect.assertions(2);

      const user = setupUser();
      const trigger = (
        <Button busy={state === "busy"} disabled={state === "disabled"}>
          Tùy chọn
        </Button>
      );
      render(<Menu trigger={trigger}>{actions()}</Menu>);

      await user.click(opener());
      // A disabled button takes no focus, and so no key.
      opener().focus();
      await user.keyboard("{Enter}");
      await user.keyboard(" ");
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowUp}");

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(opener()).toHaveAttribute("aria-expanded", "false");
    },
  );

  it("does nothing for a press on a disabled item, and stays open", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onSelect = vi.fn<OnSelect>();
    render(menuOf(actions(onSelect)));
    await user.click(opener());
    const menu = await opened();

    await user.click(screen.getByRole("menuitem", { name: "Tải xuống" }));

    expect(onSelect).not.toHaveBeenCalled();
    expect(menu).toBeVisible();
  });

  it("names a group of items by its heading", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      menuOf(
        <MenuGroup label="Giọng đọc">
          <MenuItem onSelect={vi.fn<OnSelect>()}>Đổi tên</MenuItem>
        </MenuGroup>,
      ),
    );

    await user.click(opener());
    await opened();
    const group = screen.getByRole("group", { name: "Giọng đọc" });

    expect(within(group).getByRole("menuitem")).toHaveTextContent("Đổi tên");
    expect(within(group).getByText("Giọng đọc")).toBeVisible();
  });

  it("says which choice holds, and shows the check on that one alone, which a screen reader does not meet", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(menuOf(languages()));

    await user.click(opener());
    await opened();
    const group = screen.getByRole("group", { name: "Ngôn ngữ" });
    const [held, other] = within(group).getAllByRole("menuitemradio");

    expect(held).toHaveAccessibleName("Tiếng Việt");
    expect(held).toBeChecked();
    expect(other).not.toBeChecked();
    expect(
      [held, other].map((choice: Element | undefined) => {
        const check = choice?.querySelector("svg");
        return [
          check?.getAttribute("aria-hidden"),
          check?.parentElement?.hidden,
        ];
      }),
    ).toStrictEqual([
      ["true", false],
      ["true", true],
    ]);
  });

  it("tells the app the choice that a person makes, once, and closes", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(menuOf(languages(onValueChange)));
    await user.click(opener());
    await opened();

    await user.click(screen.getByRole("menuitemradio", { name: "English" }));
    await gone();
    await focused(opener());

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("en");
    expect(opener()).toHaveAttribute("aria-expanded", "false");
  });

  it("names choices with no heading by nothing, and by nothing that is missing from the page", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      menuOf(
        <MenuRadioGroup onValueChange={vi.fn<OnValueChange>()} value="vi">
          <MenuRadioItem value="vi">Tiếng Việt</MenuRadioItem>
        </MenuRadioGroup>,
      ),
    );

    await user.click(opener());
    await opened();
    const group = screen.getByRole("group");

    const named = document.querySelector(
      `[id="${group.getAttribute("aria-labelledby")}"]`,
    );

    expect(group).toHaveAccessibleName("");
    expect(named).toBeEmptyDOMElement();
    expect(named).not.toBeVisible();
  });

  it("after a choice, gives the focus to what the app names", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(
      <>
        <input aria-label="Văn bản" />
        {menuOf(actions(), () =>
          screen.getByRole("textbox", { name: "Văn bản" }),
        )}
      </>,
    );
    await user.click(opener());
    await opened();

    await user.click(screen.getByRole("menuitem", { name: "Đổi tên" }));
    await gone();
    await focused(screen.getByRole("textbox", { name: "Văn bản" }));

    expect(screen.getByRole("textbox", { name: "Văn bản" })).toHaveFocus();
  });

  it("closed with no choice, gives the focus to its button whatever the app names, also the time after a choice", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <>
        <input aria-label="Văn bản" />
        {menuOf(actions(), () =>
          screen.getByRole("textbox", { name: "Văn bản" }),
        )}
      </>,
    );
    await user.click(opener());
    await opened();
    await user.click(screen.getByRole("menuitem", { name: "Đổi tên" }));
    await gone();
    await focused(screen.getByRole("textbox", { name: "Văn bản" }));

    await user.click(opener());
    await opened();
    await user.keyboard("{Escape}");
    await gone();
    await focused(opener());

    expect(opener()).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "Văn bản" })).not.toHaveFocus();
  });

  it("has an item that says it opens a menu of more, which is not in the page until it opens", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(menuOf(folders()));

    await user.click(opener());
    await opened();
    const item = screen.getByRole("menuitem", { name: "Chuyển vào thư mục" });

    expect(item).toHaveAttribute("aria-haspopup", "menu");
    expect(item).toHaveAttribute("aria-expanded", "false");
    expect(item.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByRole("menu")).toHaveLength(1);
  });

  it("opens the menu of more by the right arrow, named by its item, with the focus on its first item, and closes it alone by the left arrow", async () => {
    expect.assertions(5);

    const user = setupUser();
    render(menuOf(folders()));
    opener().focus();
    await user.keyboard("{ArrowUp}");
    const menu = await opened();
    await until(
      () => itemWithFocus(menu) === "Chuyển vào thư mục",
      "the last item has the focus",
    );

    await user.keyboard("{ArrowRight}");
    const more = await opened("Chuyển vào thư mục");
    await until(
      () => itemWithFocus(more) !== undefined,
      "an item of the menu of more has the focus",
    );

    expect(itemWithFocus(more)).toBe("Dùng chung");
    expect(
      screen.getByRole("menuitem", { name: "Chuyển vào thư mục" }),
    ).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{ArrowLeft}");
    await until(
      () => screen.getAllByRole("menu").length === 1,
      "the menu of more has left the page",
    );
    await focused(menu);

    expect(menu).toBeVisible();
    expect(itemWithFocus(menu)).toBe("Chuyển vào thư mục");
    expect(opener()).toHaveAttribute("aria-expanded", "true");
  });

  it("does the item that a person chooses in a menu of more, closes both, and gives the focus to what the app names", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onSelect = vi.fn<OnSelect>();
    render(
      <>
        <input aria-label="Văn bản" />
        {menuOf(folders(onSelect), () =>
          screen.getByRole("textbox", { name: "Văn bản" }),
        )}
      </>,
    );
    await user.click(opener());
    await opened();
    await user.click(
      screen.getByRole("menuitem", { name: "Chuyển vào thư mục" }),
    );
    await opened("Chuyển vào thư mục");

    await user.click(screen.getByRole("menuitem", { name: "Dùng chung" }));
    await gone();
    await focused(screen.getByRole("textbox", { name: "Văn bản" }));

    expect(onSelect).toHaveBeenCalledExactlyOnceWith();
    expect(opener()).toHaveAttribute("aria-expanded", "false");
    expect(document.body.children).toHaveLength(1);
  });

  it("closes a menu of more with the menu it came from by Escape, and gives the focus back to the button", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onSelect = vi.fn<OnSelect>();
    render(menuOf(folders(onSelect)));
    await user.click(opener());
    await opened();
    await user.click(
      screen.getByRole("menuitem", { name: "Chuyển vào thư mục" }),
    );
    await opened("Chuyển vào thư mục");

    await user.keyboard("{Escape}");
    await gone();
    await focused(opener());

    expect(onSelect).not.toHaveBeenCalled();
    expect(opener()).toHaveAttribute("aria-expanded", "false");
  });

  it("wears exactly the classes of its recipe on each part, with the app's on the list and on an item", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <Menu className="w-56" trigger={<Button>Tùy chọn</Button>}>
        <MenuGroup label="Giọng đọc">
          <MenuItem
            className="justify-between"
            onSelect={vi.fn<OnSelect>()}
            shortcut={["F2"]}
          >
            Đổi tên
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem onSelect={vi.fn<OnSelect>()} variant="destructive">
          Xóa giọng đọc
        </MenuItem>
        {languages()}
        <MenuSub label="Chuyển vào thư mục">{undefined}</MenuSub>
      </Menu>,
    );

    await user.click(opener());
    const menu = await opened();
    const held = screen.getByRole("menuitemradio", { name: "Tiếng Việt" });
    const more = screen.getByRole("menuitem", { name: "Chuyển vào thư mục" });
    const neutral = menuRecipe();

    expect({
      arrow: more.querySelector("svg")?.getAttribute("class"),
      check: held.querySelector("svg")?.parentElement?.className,
      content: menu.className,
      destructive: screen.getByRole("menuitem", { name: "Xóa giọng đọc" })
        .className,
      heading: screen.getByText("Giọng đọc").className,
      item: screen.getByRole("menuitem", { name: "Đổi tên" }).className,
      more: more.className,
      positioner: menu.parentElement?.className,
      radio: held.className,
      separator: screen.getByRole("separator").className,
      shortcut: screen.getByText("F2").closest("[data-part=shortcut]")
        ?.className,
    }).toStrictEqual({
      arrow: neutral.indicator,
      check: neutral.itemIndicator,
      content: menuRecipe({ classNames: { content: "w-56" } }).content,
      destructive: menuRecipe({ variant: "destructive" }).item,
      heading: neutral.itemGroupLabel,
      item: menuRecipe({ classNames: { item: "justify-between" } }).item,
      more: neutral.item,
      positioner: neutral.positioner,
      radio: neutral.item,
      separator: neutral.separator,
      shortcut: neutral.shortcut,
    });

    expect(unnamedParts(neutral)).toStrictEqual([]);
  });

  it("tells the app each time it opens and closes, by a press, a key or a choice, and still opens and closes itself", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(
      <Menu onOpenChange={onOpenChange} trigger={<Button>Tùy chọn</Button>}>
        {actions()}
      </Menu>,
    );

    await user.click(opener());
    await opened();
    await user.keyboard("{Escape}");
    await gone();
    await focused(opener());
    await user.keyboard("{Enter}");
    await opened();
    await user.click(screen.getByRole("menuitem", { name: "Đổi tên" }));
    await gone();

    expect(onOpenChange.mock.calls).toStrictEqual([
      [true],
      [false],
      [true],
      [false],
    ]);
    expect(opener()).toHaveAttribute("aria-expanded", "false");
  });

  it("does not tell the app of a menu that a busy button refuses to open", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(
      <Menu
        onOpenChange={onOpenChange}
        trigger={<Button busy>Tùy chọn</Button>}
      >
        {actions()}
      </Menu>,
    );
    opener().focus();

    await user.keyboard("{Enter}");
    await user.keyboard("{ArrowDown}");

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it.each([
    ["e", "English"],
    ["t", "Theo máy"],
  ] as const)(
    "goes by the letter %s to the choice whose label starts with it, %s, and not to the one whose value does",
    async (letter: string, label: string) => {
      expect.assertions(1);

      const user = setupUser();
      render(
        menuOf(
          <MenuRadioGroup onValueChange={vi.fn<OnValueChange>()} value="a1">
            <MenuRadioItem value="a1">Tiếng Việt</MenuRadioItem>
            <MenuRadioItem value="t2">English</MenuRadioItem>
            <MenuRadioItem value="e3">Theo máy</MenuRadioItem>
          </MenuRadioGroup>,
        ),
      );
      opener().focus();
      await user.keyboard("{Enter}");
      const menu = await opened();

      await user.keyboard(letter);

      expect(itemWithFocus(menu)).toBe(label);
    },
  );

  it("holds in two groups a choice of the same value, each its own item, and tells each group of its own choice alone", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onSpeed = vi.fn<OnValueChange>();
    const onTone = vi.fn<OnValueChange>();
    render(
      menuOf(
        <>
          <MenuRadioGroup label="Tốc độ" onValueChange={onSpeed} value="chậm">
            <MenuRadioItem value="tự-động">Tốc độ tự động</MenuRadioItem>
            <MenuRadioItem value="chậm">Chậm</MenuRadioItem>
          </MenuRadioGroup>
          <MenuRadioGroup label="Giọng" onValueChange={onTone} value="tự-động">
            <MenuRadioItem value="tự-động">Giọng tự động</MenuRadioItem>
            <MenuRadioItem value="trầm">Trầm</MenuRadioItem>
          </MenuRadioGroup>
        </>,
      ),
    );
    opener().focus();
    await user.keyboard("{Enter}");
    const menu = await opened();
    const [speed, , tone] = screen.getAllByRole("menuitemradio");

    expect([speed?.id === tone?.id, speed, tone]).toStrictEqual([
      false,
      expect.not.objectContaining({ ariaChecked: "true" }),
      expect.objectContaining({ ariaChecked: "true" }),
    ]);

    await user.keyboard("{ArrowDown}{ArrowDown}");

    expect(itemWithFocus(menu)).toBe("Giọng tự động");

    await user.keyboard("{ArrowUp}{ArrowUp}{Enter}");
    await gone();

    expect(onSpeed).toHaveBeenCalledExactlyOnceWith("tự-động");
    expect(onTone).not.toHaveBeenCalled();
  });

  it("hands the app's ref and id to the list, which its button says it opens", async () => {
    expect.assertions(4);

    const user = setupUser();
    const ref = createRef<HTMLDivElement>();
    render(
      <Menu id="tuy-chon" ref={ref} trigger={<Button>Tùy chọn</Button>}>
        {actions()}
      </Menu>,
    );

    expect(ref.current).toBeNull();

    await user.click(opener());
    const menu = await opened();

    expect(ref.current).toBe(menu);
    expect(menu).toHaveAttribute("id", "tuy-chon");
    expect(opener()).toHaveAttribute("aria-controls", "tuy-chon");
  });

  it("hands the app's data attributes to the list and to each item, under their own", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(
      <Menu
        data-part="của-app"
        data-state="của-app"
        data-testid="tùy-chọn"
        trigger={<Button>Tùy chọn</Button>}
      >
        <MenuItem
          data-part="của-app"
          data-testid="đổi-tên"
          onSelect={vi.fn<OnSelect>()}
        >
          Đổi tên
        </MenuItem>
        <MenuRadioGroup onValueChange={vi.fn<OnValueChange>()} value="vi">
          <MenuRadioItem
            data-state="của-app"
            data-testid="tiếng-việt"
            data-value="của-app"
            value="vi"
          >
            Tiếng Việt
          </MenuRadioItem>
        </MenuRadioGroup>
      </Menu>,
    );

    await user.click(opener());
    const menu = await opened();

    expect(signsOf(menu)).toStrictEqual(["tùy-chọn", "content", "open"]);
    expect(
      signsOf(screen.getByRole("menuitem", { name: "Đổi tên" })),
    ).toStrictEqual(["đổi-tên", "item", undefined]);
    expect(
      signsOf(screen.getByRole("menuitemradio", { name: "Tiếng Việt" })),
    ).toStrictEqual(["tiếng-việt", "item", "checked"]);
    expect(
      screen.getByRole("menuitemradio", { name: "Tiếng Việt" }).dataset[
        "value"
      ],
    ).not.toBe("của-app");
  });

  it("hands the app's ref to an item and to a choice", async () => {
    expect.assertions(2);

    const user = setupUser();
    const item = createRef<HTMLDivElement>();
    const choice = createRef<HTMLDivElement>();
    render(
      menuOf(
        <>
          <MenuItem onSelect={vi.fn<OnSelect>()} ref={item}>
            Đổi tên
          </MenuItem>
          <MenuRadioGroup onValueChange={vi.fn<OnValueChange>()} value="vi">
            <MenuRadioItem ref={choice} value="vi">
              Tiếng Việt
            </MenuRadioItem>
          </MenuRadioGroup>
        </>,
      ),
    );

    await user.click(opener());
    await opened();

    expect(item.current).toBe(
      screen.getByRole("menuitem", { name: "Đổi tên" }),
    );
    expect(choice.current).toBe(
      screen.getByRole("menuitemradio", { name: "Tiếng Việt" }),
    );
  });

  it("hands the app's ref, id and data attributes to a group and to a group of choices, each still named by its heading", async () => {
    expect.assertions(4);

    const user = setupUser();
    const group = createRef<HTMLDivElement>();
    const choices = createRef<HTMLDivElement>();
    render(
      menuOf(
        <>
          <MenuGroup
            data-part="của-app"
            data-testid="nhóm"
            id="nhom"
            label="Giọng đọc"
            ref={group}
          >
            <MenuItem onSelect={vi.fn<OnSelect>()}>Đổi tên</MenuItem>
          </MenuGroup>
          <MenuRadioGroup
            data-part="của-app"
            data-testid="lựa-chọn"
            id="lua-chon"
            label="Ngôn ngữ"
            onValueChange={vi.fn<OnValueChange>()}
            ref={choices}
            value="vi"
          >
            <MenuRadioItem value="vi">Tiếng Việt</MenuRadioItem>
          </MenuRadioGroup>
        </>,
      ),
    );

    await user.click(opener());
    await opened();

    expect(group.current).toBe(
      screen.getByRole("group", { name: "Giọng đọc" }),
    );
    expect([group.current?.id, ...signsOf(group.current)]).toStrictEqual([
      "nhom",
      "nhóm",
      "item-group",
      undefined,
    ]);
    expect(choices.current).toBe(
      screen.getByRole("group", { name: "Ngôn ngữ" }),
    );
    expect([choices.current?.id, ...signsOf(choices.current)]).toStrictEqual([
      "lua-chon",
      "lựa-chọn",
      "item-group",
      undefined,
    ]);
  });

  it("hands the app's ref, id and data attributes to a separator", async () => {
    expect.assertions(2);

    const user = setupUser();
    const ref = createRef<HTMLHRElement>();
    render(
      menuOf(
        <>
          {actions()}
          <MenuSeparator
            data-part="của-app"
            data-testid="đường-kẻ"
            id="duong-ke"
            ref={ref}
          />
        </>,
      ),
    );

    await user.click(opener());
    await opened();
    const separator = screen.getByRole("separator");

    expect(ref.current).toBe(separator);
    expect([
      separator.id,
      separator.dataset["testid"],
      separator.dataset["part"],
    ]).toStrictEqual(["duong-ke", "đường-kẻ", "separator"]);
  });

  it("hands the app's ref, id and data attributes to the item that opens a menu of more, which still names that menu", async () => {
    expect.assertions(3);

    const user = setupUser();
    const ref = createRef<HTMLDivElement>();
    render(
      menuOf(
        <MenuSub
          data-part="của-app"
          data-testid="thư-mục"
          id="thu-muc"
          label="Chuyển vào thư mục"
          ref={ref}
        >
          <MenuItem onSelect={vi.fn<OnSelect>()}>Dùng chung</MenuItem>
        </MenuSub>,
      ),
    );
    opener().focus();
    await user.keyboard("{Enter}");
    await opened();
    const item = screen.getByRole("menuitem", { name: "Chuyển vào thư mục" });

    expect(ref.current).toBe(item);
    expect([
      item.id,
      item.dataset["testid"],
      item.dataset["part"],
    ]).toStrictEqual(["thu-muc", "thư-mục", "trigger-item"]);

    await user.keyboard("{ArrowRight}");
    const more = await opened("Chuyển vào thư mục");

    expect(itemWithFocus(more)).toBe("Dùng chung");
  });

  it.each([
    [
      "has an id of its own",
      <button id="cua-app" key="id" type="button">
        Tùy chọn
      </button>,
    ],
    ["does not hand on the props it is given", <Deaf key="deaf" />],
  ] as const)(
    "warns in development of a button that %s, which it cannot find",
    (_name: string, trigger: Parameters<typeof Menu>[0]["trigger"]) => {
      render(<Menu trigger={trigger}>{actions()}</Menu>);

      expectLogged(
        "warn",
        /^Gốm: the trigger of a Menu did not take the props that the Menu gave it/u,
      );

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    },
  );
});

/** A person, whose mouse and keys a test drives. */
type User = ReturnType<typeof setupUser>;

/** Each way to choose the item that has the focus, whose role is `role`. */
const WAYS: readonly (readonly [
  string,
  (user: User, role: string) => Promise<void>,
])[] = [
  [
    "a press",
    async (user: User, role: string): Promise<void> => {
      await user.click(screen.getByRole(role));
    },
  ],
  [
    "Enter",
    async (user: User): Promise<void> => {
      await user.keyboard("{Enter}");
    },
  ],
  [
    "Space",
    async (user: User): Promise<void> => {
      await user.keyboard(" ");
    },
  ],
];

/** Opens the menu with the keyboard, and gives it once its first item has the focus. */
async function openedByKey(user: User): Promise<HTMLElement> {
  opener().focus();
  await user.keyboard("{Enter}");
  const menu = await opened();
  await itemReached(menu);
  return menu;
}

/** Waits until an item of `menu` has the focus. */
async function itemReached(menu: Element): Promise<void> {
  await until(() => itemWithFocus(menu) !== undefined, "an item has the focus");
}

/** An item that is checked or not. */
function gridOf(checked: boolean, onCheckedChange: OnCheckedChange): ReactNode {
  return (
    <MenuCheckboxItem
      checked={checked}
      onCheckedChange={onCheckedChange}
      shortcut={["⌘", "G"]}
    >
      Hiện lưới
    </MenuCheckboxItem>
  );
}

/** The item that is checked or not, on the page. */
function grid(): HTMLElement {
  return screen.getByRole("menuitemcheckbox", { name: "Hiện lưới" });
}

describe(MenuCheckboxItem, () => {
  it.each(WAYS)(
    "is toggled by %s, once each time, and leaves the menu open",
    async (_name, choose) => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      const { rerender } = render(menuOf(gridOf(false, onCheckedChange)));
      const menu = await openedByKey(user);

      await choose(user, "menuitemcheckbox");

      expect(grid()).not.toBeChecked();

      rerender(menuOf(gridOf(true, onCheckedChange)));

      expect(grid()).toBeChecked();

      await choose(user, "menuitemcheckbox");

      expect(onCheckedChange.mock.calls).toStrictEqual([[true], [false]]);
      expect(menu).toBeVisible();
    },
  );

  it("toggled and then left by Escape, is no choice: the focus goes back to the button, not to what the app names for one", async () => {
    expect.assertions(1);

    const user = setupUser();
    const item = gridOf(false, vi.fn<OnCheckedChange>());
    render(menuOf(item, () => document.body));
    await user.click(opener());
    await opened();

    await user.click(grid());
    await user.keyboard("{Escape}");
    await gone();
    await focused(opener());

    expect(opener()).toHaveFocus();
  });

  it("toggled in a menu of more, is no choice of the menu it came from either", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(
      menuOf(
        <MenuSub label="Thêm">
          {gridOf(false, vi.fn<OnCheckedChange>())}
        </MenuSub>,
        () => document.body,
      ),
    );
    await user.click(opener());
    await opened();
    await user.click(screen.getByRole("menuitem", { name: "Thêm" }));
    await opened("Thêm");

    await user.click(grid());
    await user.keyboard("{Escape}");
    await gone();
    await focused(opener());

    expect(opener()).toHaveFocus();
  });

  it("is found by the first letter of its label", async () => {
    expect.assertions(1);

    const user = setupUser();
    const item = gridOf(false, vi.fn<OnCheckedChange>());
    render(menuOf(item));
    await user.click(opener());
    const menu = await opened();

    await user.keyboard("h");

    expect(itemWithFocus(menu)).toMatch(/^Hiện lưới/u);
  });

  it("disabled, is passed over and takes no press", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(
      menuOf(
        <MenuCheckboxItem checked disabled onCheckedChange={onCheckedChange}>
          Hiện lưới
        </MenuCheckboxItem>,
      ),
    );
    await user.click(opener());
    await opened();

    await user.click(grid());

    expect(grid()).toHaveAttribute("aria-disabled", "true");
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("wears the classes of the recipe and the app's own, names each part, and keeps the app's ref and data, with the place of its check while it is not checked", async () => {
    expect.assertions(5);

    const user = setupUser();
    const ref = createRef<HTMLDivElement>();
    render(
      menuOf(
        <MenuCheckboxItem
          checked={false}
          className="justify-between"
          data-part="của-app"
          data-testid="lưới"
          onCheckedChange={vi.fn<OnCheckedChange>()}
          ref={ref}
          shortcut={["⌘", "G"]}
        >
          Hiện lưới
        </MenuCheckboxItem>,
      ),
    );
    await user.click(opener());
    await opened();
    const classNames = menuRecipe({ classNames: { item: "justify-between" } });
    const [keys, check] = grid().children;

    expect(ref.current).toBe(grid());
    expect(signsOf(grid())).toStrictEqual(["lưới", "item", "unchecked"]);
    expect(grid()).toHaveAttribute("class", classNames.item);
    expect([keys?.className, keys?.getAttribute("aria-hidden")]).toStrictEqual([
      classNames.shortcut,
      "true",
    ]);
    expect([check?.className, check?.childElementCount]).toStrictEqual([
      classNames.itemIndicator,
      0,
    ]);
  });
});

/** A link in a menu, whose page the app shows itself when it is given `onFollow`. */
function linkOf(onFollow?: OnFollow): ReactNode {
  return (
    <MenuLinkItem
      data-part="của-app"
      data-testid="lịch-sử"
      href="#lich-su"
      onFollow={onFollow}
      shortcut={["G", "H"]}
    >
      Lịch sử
    </MenuLinkItem>
  );
}

// What the browser does with a link, and one that a key chose with another
// held, are tested in a browser: jsdom follows none.
describe(MenuLinkItem, () => {
  it("is a link that is an item of the menu, named by its label alone, with the app's ref and data", async () => {
    expect.assertions(4);

    const user = setupUser();
    const ref = createRef<HTMLAnchorElement>();
    render(
      menuOf(
        <MenuLinkItem data-testid="trợ-giúp" href="#tro-giup" ref={ref}>
          Trợ giúp
        </MenuLinkItem>,
      ),
    );
    await user.click(opener());
    await opened();
    const link = screen.getByRole("menuitem", { name: "Trợ giúp" });

    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#tro-giup");
    expect(signsOf(link)).toStrictEqual(["trợ-giúp", "item", undefined]);
    expect(ref.current).toBe(link);
  });

  it.each(WAYS)(
    "chosen by %s, tells the app its address once in place of the browser, which stays where it is, and the menu closes once",
    async (_name, choose) => {
      expect.assertions(3);

      const user = setupUser();
      const onFollow = vi.fn<OnFollow>();
      const onOpenChange = vi.fn<OnOpenChange>();
      render(
        <Menu onOpenChange={onOpenChange} trigger={<Button>Tùy chọn</Button>}>
          {linkOf(onFollow)}
        </Menu>,
      );
      await openedByKey(user);

      await choose(user, "menuitem");
      await gone();

      expect(onFollow).toHaveBeenCalledExactlyOnceWith("#lich-su");
      expect(globalThis.location.hash).toBe("");
      expect(onOpenChange.mock.calls).toStrictEqual([[true], [false]]);
    },
  );

  it("chosen by Enter in a menu of more, tells the app its address once, and the browser stays where it is", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onFollow = vi.fn<OnFollow>();
    const more = <MenuSub label="Thêm">{linkOf(onFollow)}</MenuSub>;
    render(menuOf(more));
    await openedByKey(user);
    await user.keyboard("{ArrowRight}");
    await itemReached(await opened("Thêm"));

    await user.keyboard("{Enter}");
    await gone();

    expect(onFollow).toHaveBeenCalledExactlyOnceWith("#lich-su");
    expect(globalThis.location.hash).toBe("");
  });

  it("chosen by Enter in a context menu, tells the app its address once, and its close once", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onClose = vi.fn<() => void>();
    const onFollow = vi.fn<OnFollow>();
    render(
      <ContextMenu label="Bảng" onClose={onClose} point={new DOMRect(10, 20)}>
        {linkOf(onFollow)}
      </ContextMenu>,
    );
    const menu = await opened("Bảng");

    await user.keyboard("{ArrowDown}");
    await itemReached(menu);
    await user.keyboard("{Enter}");
    await until(() => onFollow.mock.calls.length > 0, "the link is followed");

    expect(onFollow).toHaveBeenCalledExactlyOnceWith("#lich-su");
    expect(globalThis.location.hash).toBe("");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("pressed with Ctrl held, is the browser's to follow, and the app hears nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onFollow = vi.fn<OnFollow>();
    render(menuOf(linkOf(onFollow)));
    await user.click(opener());
    await opened();

    await user.keyboard("{Control>}");
    await user.click(screen.getByRole("menuitem"));
    await user.keyboard("{/Control}");

    expect(onFollow).not.toHaveBeenCalled();
    expect(globalThis.location.hash).toBe("#lich-su");

    // The next test starts where this one did.
    globalThis.history.replaceState(undefined, "", "/");
  });
});

type OnClose = () => void;

/** A point, as an event of the browser gives one: jsdom has no DOMPoint. */
const POINT = new DOMRect(10, 20);

/** What `contextMenuOf` takes. */
interface ContextMenuCase {
  readonly onClose?: OnClose;
  readonly onSelect?: OnSelect;
  readonly point?: DOMRect | undefined;
}

/** A context menu of the three things to do, open at `point` when it has one. */
function contextMenuOf(given: ContextMenuCase): ReactNode {
  return (
    <ContextMenu
      className="w-56"
      data-testid="bang"
      id="bang"
      label="Bảng"
      onClose={given.onClose ?? vi.fn<OnClose>()}
      point={given.point}
    >
      {actions(given.onSelect)}
    </ContextMenu>
  );
}

/** Two rows that take the focus, and the menu, open at `point` when it has one. */
function rowsAnd(point?: DOMRect): ReactNode {
  return (
    <>
      <button type="button">Hàng một</button>
      <button type="button">Hàng hai</button>
      {contextMenuOf({ point })}
    </>
  );
}

// Where its list stands, and where the focus goes, are tested in a browser.
describe(ContextMenu, () => {
  it("draws nothing while it has no point", () => {
    const { baseElement } = render(contextMenuOf({}));

    expect(baseElement).toHaveTextContent("");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("is a menu named by its label while it has one, and by no button", async () => {
    expect.hasAssertions();

    render(contextMenuOf({ point: POINT }));
    const menu = await screen.findByRole("menu", { name: "Bảng" });

    expect(menu).not.toHaveAttribute("aria-labelledby");
  });

  it("puts the app's id, data and classes on the list", async () => {
    expect.hasAssertions();

    render(contextMenuOf({ point: POINT }));
    const menu = await screen.findByTestId("bang");

    expect(menu).toHaveAttribute("id", "bang");
    expect(menu).toHaveAttribute("data-part", "content");
    expect(menu).toHaveClass(
      ...menuRecipe({ classNames: { content: "w-56" } }).content.split(" "),
    );
  });

  it("tells the app once of a choice and once of its close, and stays while the app keeps its point", async () => {
    expect.hasAssertions();

    const onClose = vi.fn<OnClose>();
    const onSelect = vi.fn<OnSelect>();
    render(contextMenuOf({ onClose, onSelect, point: POINT }));

    await setupUser().click(
      await screen.findByRole("menuitem", { name: "Đổi tên" }),
    );

    expect(onSelect).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.getByRole("menu")).toHaveAttribute("data-state", "open");
  });

  it("leaves the page once the app takes its point away", async () => {
    expect.hasAssertions();

    const { rerender } = render(contextMenuOf({ point: POINT }));
    await screen.findByRole("menu", { name: "Bảng" });

    rerender(contextMenuOf({}));

    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });

  it("gives the focus back to what had it at its last point, when a right click elsewhere has moved it", async () => {
    expect.hasAssertions();

    const { rerender } = render(rowsAnd());
    screen.getByRole("button", { name: "Hàng một" }).focus();
    rerender(rowsAnd(POINT));
    const second = screen.getByRole("button", { name: "Hàng hai" });
    await waitFor(() => {
      expect(screen.getByRole("menu")).toHaveFocus();
    });

    act(() => {
      second.focus();
    });
    rerender(rowsAnd(new DOMRect(5, 5)));
    await waitFor(() => {
      expect(screen.getByRole("menu")).toHaveFocus();
    });
    rerender(rowsAnd());

    await waitFor(() => {
      expect(second).toHaveFocus();
    });
  });
});
