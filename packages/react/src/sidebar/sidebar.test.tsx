import { Menu, MenuItem } from "#src/menu/menu.entry.ts";
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
  SidebarSubmenu,
  sidebarRecipe,
} from "./sidebar.entry.ts";
import type { SidebarLinkProps, SidebarSubmenuProps } from "./sidebar.entry.ts";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import type { RenderResult } from "@testing-library/react";
import { expectLogged } from "@gom/vitest-config/log";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Its widths, what moves as it collapses, where the box of a submenu
// stands, and how each row looks are tested in a browser
// (`apps/site/browser/sidebar.test.ts`): jsdom lays nothing out.

type OnFollow = (href: string) => void;
type OnChange = (is: boolean) => void;

/** Draws `drawn` on a screen that is narrow, or wide: jsdom answers no media query, so the test does. */
function draw(drawn: ReactNode, narrow = false): RenderResult {
  vi.stubGlobal("matchMedia", (): Partial<MediaQueryList> => ({
    addEventListener: vi.fn<() => void>(),
    matches: narrow,
    removeEventListener: vi.fn<() => void>(),
  }));
  return render(drawn);
}

/** An icon of an app. */
const icon = <svg aria-hidden="true" />;

/** A link to the inbox, with what the test gives it. */
function inbox(props: Partial<SidebarLinkProps> = {}): ReactNode {
  const all: SidebarLinkProps = {
    children: "Hộp thư",
    href: "/hop-thu",
    icon,
    ...props,
  };
  return createElement(SidebarLink, all);
}

/** What a test gives the submenu of the glazes: all but what it holds. */
type Glazes = SidebarSubmenuProps extends infer Props
  ? Props extends unknown
    ? Omit<Props, "children" | "icon" | "label">
    : never
  : never;

/** The glazes, a submenu with two pages. */
function glazes(props: Glazes = {}): ReactNode {
  const all: SidebarSubmenuProps = {
    children: (
      <>
        <SidebarLink href="/men/lam">Men lam</SidebarLink>
        <SidebarLink href="/men/ran">Men rạn</SidebarLink>
      </>
    ),
    icon,
    label: "Men",
    ...props,
  };
  return createElement(SidebarSubmenu, all);
}

/** What a test gives the sidebar of an app that keeps its state. */
interface Given {
  readonly children?: ReactNode;
  readonly collapsed?: boolean;
  readonly onCollapsed?: OnChange;
  readonly onOpen?: OnChange;
  readonly open?: boolean;
}

/** The sidebar of an app, which keeps whether it is collapsed and whether its sheet is open. */
function App(props: Given): ReactNode {
  const [collapsed, setCollapsed] = useState(props.collapsed ?? false);
  const [open, setOpen] = useState(props.open ?? false);
  return (
    <Sidebar
      closeLabel="Đóng"
      collapseLabel="Thu gọn"
      collapsed={collapsed}
      expandLabel="Mở rộng"
      label="Xưởng"
      onCollapsedChange={(is: boolean) => {
        setCollapsed(is);
        props.onCollapsed?.(is);
      }}
      onOpenChange={(is: boolean) => {
        setOpen(is);
        props.onOpen?.(is);
      }}
      open={open}
    >
      <SidebarHeader icon={icon}>Xưởng gốm</SidebarHeader>
      <SidebarBody>
        <SidebarGroup label="Việc">{props.children ?? inbox()}</SidebarGroup>
      </SidebarBody>
      <SidebarFooter>
        <SidebarButton icon={icon}>Trợ giúp</SidebarButton>
      </SidebarFooter>
    </Sidebar>
  );
}

/** The row named `name`, a button. */
function row(name: string): HTMLElement {
  return screen.getByRole("button", { name });
}

describe(Sidebar, () => {
  it("is a navigation with a name, whose links are items of a list with the name of their group", () => {
    draw(<App />);
    const nav = screen.getByRole("navigation", { name: "Xưởng" });
    const list = screen.getByRole("list", { name: "Việc" });

    expect(nav).toContainElement(list);
    expect(
      screen.getByRole("link", { name: "Hộp thư" }).closest("li")
        ?.parentElement,
    ).toBe(list);
    expect(row("Trợ giúp").closest("li")).toBeNull();
  });

  it("gives each part the classes of the recipe, by the name of the part", () => {
    draw(
      <App>
        {inbox({ count: 3 })}
        {glazes({ defaultOpen: true })}
      </App>,
    );

    expect(unnamedParts(sidebarRecipe())).toStrictEqual([
      "popoverLabel",
      "popoverBody",
    ]);
  });

  it("gives its root the app's ref, id, class and data attributes", () => {
    const ref = createRef<HTMLElement>();
    draw(
      <Sidebar
        className="sticky"
        closeLabel="Đóng"
        data-testid="nav"
        id="nav"
        label="Xưởng"
        onOpenChange={vi.fn<OnChange>()}
        open={false}
        ref={ref}
      >
        <SidebarBody data-testid="body">{inbox()}</SidebarBody>
      </Sidebar>,
    );
    const nav = screen.getByRole("navigation");

    expect(ref.current).toBe(nav);
    expect(nav).toHaveAttribute("id", "nav");
    expect(nav).toHaveAttribute("data-testid", "nav");
    expect(nav).toHaveClass("sticky");
    expect(screen.getByTestId("body")).toHaveAttribute("data-part", "body");
  });

  it("is a column on a server, which cannot know the screen", () => {
    expect(renderToString(<App open />)).toContain("<nav");
  });
});

describe("the button that collapses it", () => {
  it("asks for the other state, says what it does next, and keeps the focus", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onCollapsed = vi.fn<OnChange>();
    draw(<App onCollapsed={onCollapsed} />);
    const button = row("Thu gọn");

    await user.click(button);

    expect(onCollapsed).toHaveBeenLastCalledWith(true);
    expect(row("Mở rộng")).toBe(button);
    expect(button).toHaveFocus();

    await user.click(button);

    expect(onCollapsed).toHaveBeenLastCalledWith(false);
    expect(row("Thu gọn")).toBe(button);
  });

  it("is not there without `onCollapsedChange`, and the sidebar is collapsed all the same", () => {
    draw(
      <Sidebar
        closeLabel="Đóng"
        collapsed
        label="Xưởng"
        onOpenChange={vi.fn<OnChange>()}
        open={false}
      >
        <SidebarBody>{inbox()}</SidebarBody>
      </Sidebar>,
    );

    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("navigation")).toHaveClass("w-15");
  });

  it("does not scroll with the links: it stands after what does", () => {
    draw(<App />);

    expect(row("Thu gọn").closest('[data-part="body"]')).toBeNull();
  });
});

describe(SidebarLink, () => {
  it("is a link to its page, which says that it is the one that is open", () => {
    draw(
      <App>
        {inbox({ current: true })}
        {glazes()}
      </App>,
    );
    const link = screen.getByRole("link", { name: "Hộp thư" });

    expect(link).toHaveAttribute("href", "/hop-thu");
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("says nothing of the page that is not open", () => {
    draw(<App />);

    expect(screen.getByRole("link")).not.toHaveAttribute("aria-current");
  });

  it("has its number in its name, and is described by nothing, wide or collapsed", () => {
    const { rerender } = draw(<App key="rong">{inbox({ count: 12 })}</App>);

    expect(
      screen.getByRole("link", { name: "Hộp thư 12" }),
    ).not.toHaveAccessibleDescription();

    rerender(
      <App collapsed key="gon">
        {inbox({ count: 12 })}
      </App>,
    );

    expect(
      screen.getByRole("link", { name: "Hộp thư 12" }),
    ).not.toHaveAccessibleDescription();
  });

  it("shows its name and its number in a tooltip once collapsed, and none before", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const { rerender } = draw(<App key="rong">{inbox({ count: 12 })}</App>);
    await user.tab();

    expect(screen.getByRole("link")).toHaveFocus();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();

    rerender(
      <App collapsed key="gon">
        {inbox({ count: 12 })}
      </App>,
    );
    await user.tab();

    await waitFor(() => {
      expect(document.querySelector('[role="tooltip"]')).toHaveTextContent(
        "Hộp thư · 12",
      );
    });

    // The words of the tooltip are the name, which is read already.
    expect(screen.getByRole("link")).not.toHaveAccessibleDescription();
  });

  it("calls the app's router on a plain press, in place of the browser", () => {
    const onFollow = vi.fn<OnFollow>();
    draw(<App>{inbox({ onFollow })}</App>);
    const link = screen.getByRole("link");

    // `fireEvent` says whether the browser still does what it does by itself.
    expect(fireEvent.click(link)).toBe(false);
    expect(onFollow).toHaveBeenCalledExactlyOnceWith("/hop-thu");
  });

  it.each(["ctrlKey", "metaKey", "shiftKey", "altKey"])(
    "does not call the app's router with %s held",
    (key: string) => {
      const onFollow = vi.fn<OnFollow>();
      // A page of its own, so that jsdom has nowhere to go.
      draw(<App>{inbox({ href: "#hop-thu", onFollow })}</App>);

      expect(fireEvent.click(screen.getByRole("link"), { [key]: true })).toBe(
        true,
      );
      expect(onFollow).not.toHaveBeenCalled();
    },
  );

  it("warns in development when it has no icon, and nothing would show once collapsed", () => {
    expect.hasAssertions();

    draw(<App>{inbox({ icon: undefined })}</App>);

    expectLogged("warn", /the SidebarLink "Hộp thư" has no icon/u);
  });

  it("needs no icon in a submenu, and shows none", () => {
    draw(
      <App>
        <SidebarSubmenu defaultOpen icon={icon} label="Men">
          <SidebarLink href="/men/lam" icon={icon}>
            Men lam
          </SidebarLink>
        </SidebarSubmenu>
      </App>,
    );

    expect(screen.getByRole("link").querySelector("svg")).toBeNull();
  });

  it("gives the link the app's ref, id, class and data attributes", () => {
    const ref = createRef<HTMLAnchorElement>();
    draw(
      <App collapsed>
        {inbox({ className: "mt-1", "data-testid": "thu", id: "thu", ref })}
      </App>,
    );
    const link = screen.getByTestId("thu");

    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("id", "thu");
    expect(link).toHaveClass("mt-1");
  });
});

describe(SidebarButton, () => {
  it("calls the app when it is pressed", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onClick = vi.fn<() => void>();
    draw(
      <App>
        <SidebarButton icon={icon} onClick={onClick}>
          Tìm
        </SidebarButton>
      </App>,
    );

    await user.click(row("Tìm"));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it.each([false, true])(
    "opens the menu whose trigger it is, collapsed: %s",
    async (collapsed: boolean) => {
      expect.hasAssertions();

      const user = setupUser();
      draw(
        <App collapsed={collapsed}>
          <Menu trigger={<SidebarButton icon={icon}>Lan</SidebarButton>}>
            <MenuItem onSelect={vi.fn<() => void>()}>Đăng xuất</MenuItem>
          </Menu>
        </App>,
      );

      await user.click(row("Lan"));

      await expect(
        screen.findByRole("menuitem", { name: "Đăng xuất" }),
      ).resolves.toBeVisible();
      expect(row("Lan")).toHaveAttribute("aria-expanded", "true");
    },
  );
});

describe(SidebarSubmenu, () => {
  it("opens and closes its pages in place, which a screen reader finds under it", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onOpenChange = vi.fn<OnChange>();
    draw(<App>{glazes({ onOpenChange })}</App>);

    expect(screen.queryByRole("link")).toBeNull();

    await user.click(row("Men"));
    const pages = document.querySelector(
      `[id="${row("Men").getAttribute("aria-controls")}"]`,
    );

    expect(pages).toContainElement(
      screen.getByRole("link", { name: "Men lam" }),
    );
    expect(row("Men")).toHaveAttribute("aria-expanded", "true");

    await user.click(row("Men"));

    expect(row("Men")).toHaveAttribute("aria-expanded", "false");
    expect(onOpenChange.mock.calls).toStrictEqual([[true], [false]]);
  });

  it("stays as the app says while the app controls it", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onOpenChange = vi.fn<OnChange>();
    draw(<App>{glazes({ onOpenChange, open: false })}</App>);

    await user.click(row("Men"));

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(row("Men")).toHaveAttribute("aria-expanded", "false");
  });

  it("says that it is folded while its pages are out of sight, in place or collapsed", async () => {
    expect.hasAssertions();

    const user = setupUser();
    draw(<App>{glazes({ defaultOpen: true })}</App>);

    expect(row("Men")).not.toHaveAttribute("data-folded");

    await user.click(row("Thu gọn"));

    expect(row("Men")).toHaveAttribute("data-folded");

    await user.click(row("Mở rộng"));

    // It was open, and is again.
    expect(row("Men")).toHaveAttribute("aria-expanded", "true");
  });

  it("opens its pages in a box beside it once collapsed, which has its name, and leaves what is in place alone", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onOpenChange = vi.fn<OnChange>();
    draw(<App collapsed>{glazes({ onOpenChange })}</App>);

    expect(row("Men")).toHaveAttribute("aria-haspopup", "dialog");

    await user.click(row("Men"));
    const box = await screen.findByRole("dialog", { name: "Men" });

    expect(box).toContainElement(screen.getByRole("link", { name: "Men rạn" }));
    expect(row("Men")).toHaveAttribute("aria-expanded", "true");
    expect(row("Men")).toHaveAttribute("aria-controls", box.id);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("gives the parts of that box the classes of the recipe", async () => {
    expect.hasAssertions();

    const user = setupUser();
    draw(<App collapsed>{glazes()}</App>);
    await user.click(row("Men"));
    await screen.findByRole("dialog");

    expect(
      unnamedParts(sidebarRecipe()).filter((part: string) =>
        part.startsWith("popover"),
      ),
    ).toStrictEqual([]);
  });

  it("closes the box with a second press on the row", async () => {
    expect.hasAssertions();

    const user = setupUser();
    draw(<App collapsed>{glazes()}</App>);
    await user.click(row("Men"));
    await screen.findByRole("dialog", { name: "Men" });

    await user.click(row("Men"));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    expect(row("Men")).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the box with Escape, and gives the focus back to the row", async () => {
    expect.hasAssertions();

    const user = setupUser();
    draw(<App collapsed>{glazes()}</App>);
    await user.click(row("Men"));
    await screen.findByRole("dialog", { name: "Men" });

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
    await waitFor(() => {
      expect(row("Men")).toHaveFocus();
    });
  });

  it("closes the box when a page in it is followed", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onFollow = vi.fn<OnFollow>();
    draw(
      <App collapsed>
        <SidebarSubmenu icon={icon} label="Men">
          <SidebarLink href="/men/lam" onFollow={onFollow}>
            Men lam
          </SidebarLink>
        </SidebarSubmenu>
      </App>,
    );
    await user.click(row("Men"));
    await screen.findByRole("dialog", { name: "Men" });

    await user.click(screen.getByRole("link", { name: "Men lam" }));

    expect(onFollow).toHaveBeenCalledExactlyOnceWith("/men/lam");

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("gives its row the app's ref, id, class and data attributes", () => {
    const ref = createRef<HTMLButtonElement>();
    draw(
      <App>
        {glazes({ className: "mt-1", "data-testid": "men", id: "men", ref })}
      </App>,
    );

    expect(ref.current).toBe(row("Men"));
    expect(row("Men")).toHaveAttribute("id", "men");
    expect(row("Men")).toHaveAttribute("data-testid", "men");
    expect(row("Men")).toHaveClass("mt-1");
  });
});

describe("on a narrow screen", () => {
  it("is a sheet, which is closed until the app opens it", async () => {
    expect.hasAssertions();

    const { rerender } = draw(<App key="dong" />, true);

    expect(screen.queryByRole("navigation")).toBeNull();

    rerender(<App key="mo" open />);
    const sheet = await screen.findByRole("dialog", { name: "Xưởng" });

    expect(sheet).toContainElement(
      screen.getByRole("navigation", { name: "Xưởng" }),
    );
    expect(screen.queryByText("Xưởng gốm")).toBeNull();
  });

  it("is never collapsed, and has no button for it", async () => {
    expect.hasAssertions();

    draw(
      <App collapsed open>
        {glazes()}
      </App>,
      true,
    );
    await screen.findByRole("dialog");

    expect(screen.queryByRole("button", { name: "Mở rộng" })).toBeNull();
    expect(row("Men")).not.toHaveAttribute("aria-haspopup");
  });

  it("closes when a link is followed", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onOpen = vi.fn<OnChange>();
    draw(
      <App onOpen={onOpen} open>
        {inbox({ onFollow: vi.fn<OnFollow>() })}
      </App>,
      true,
    );
    await screen.findByRole("dialog");

    await user.click(screen.getByRole("link", { name: "Hộp thư" }));

    expect(onOpen).toHaveBeenCalledExactlyOnceWith(false);
  });
});
