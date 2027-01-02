import { Breadcrumb, breadcrumbRecipe } from "./breadcrumb.entry.ts";
import type { BreadcrumbItem, BreadcrumbProps } from "./breadcrumb.entry.ts";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// What shows at each width, and what is cut, is tested in a browser
// (`apps/site/browser/breadcrumb.test.ts`). Here both forms of the row
// are on the page, since nothing measures it.

/** A path five pages deep, from the top down. */
const PATH: readonly BreadcrumbItem[] = [
  { href: "/cua-hang", label: "Cửa hàng" },
  { href: "/cua-hang/kho", label: "Kho miền Nam" },
  { href: "/cua-hang/kho/gom", label: "Gốm gia dụng" },
  { href: "/cua-hang/kho/gom/bat", label: "Bát đĩa" },
  { href: "/cua-hang/kho/gom/bat/lam", label: "Men lam" },
];

/** What a test gives the breadcrumb over its words. */
type Given = Partial<BreadcrumbProps>;

/** A breadcrumb with `given`. */
function crumbs(given: Given): ReactNode {
  return createElement(Breadcrumb, {
    items: PATH,
    label: "Đường dẫn",
    moreLabel: "Các cấp ở giữa",
    ...given,
  });
}

/** An element, as these tests read it: its text, and its name. */
interface Read {
  readonly ariaLabel: string | null;
  readonly textContent: string | null;
}

/** What the elements that `selector` finds say: their text, or the name of a button that has only an icon. */
function wordsAt(selector: string): readonly string[] {
  return Array.from(
    document.querySelectorAll(selector),
    ({ ariaLabel, textContent }: Read) => ariaLabel ?? textContent ?? "",
  );
}

/** What each item of the row says, but for those whose place has the class `name`. */
function shownWithout(name: string): readonly string[] {
  const item = `li:not(.${CSS.escape(name)})`;
  return wordsAt(
    ["a", "button", "span[aria-current]"]
      .map((part) => `${item} > ${part}`)
      .join(","),
  );
}

/** The button of the menu that a row which is `width`, `wide` or `narrow`, shows. */
function menuButton(width: string): HTMLElement {
  const [narrowOne, wideOne = document.body] = screen.getAllByRole("button");
  return width === "wide" ? wideOne : (narrowOne ?? document.body);
}

/** What a wide row shows, and what a narrow one does. */
function wide(): readonly string[] {
  return shownWithout("@min-[30rem]:hidden");
}
function narrow(): readonly string[] {
  return shownWithout("@max-[30rem]:hidden");
}

describe(Breadcrumb, () => {
  it("is a navigation with a name of its own, whose last page is the current one, and no link", () => {
    render(crumbs({ currentLabel: "Bát cơm" }));
    const current = screen.getByText("Bát cơm");

    expect(
      screen.getByRole("navigation", { name: "Đường dẫn" }),
    ).toContainElement(current);
    expect(current).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: "Bát cơm" })).toBeNull();
  });

  it.each([
    [1, ["Cửa hàng", "Đơn"], ["Cửa hàng", "Đơn"]],
    [
      2,
      ["Cửa hàng", "Kho miền Nam", "Đơn"],
      ["Các cấp ở giữa", "Kho miền Nam", "Đơn"],
    ],
    [
      3,
      ["Cửa hàng", "Kho miền Nam", "Gốm gia dụng", "Đơn"],
      ["Các cấp ở giữa", "Gốm gia dụng", "Đơn"],
    ],
    [
      4,
      ["Cửa hàng", "Các cấp ở giữa", "Bát đĩa", "Đơn"],
      ["Các cấp ở giữa", "Bát đĩa", "Đơn"],
    ],
    [
      5,
      ["Cửa hàng", "Các cấp ở giữa", "Men lam", "Đơn"],
      ["Các cấp ở giữa", "Men lam", "Đơn"],
    ],
  ])(
    "with %i pages above, shows %j where there is room and %j where there is none",
    (count: number, inWide: readonly string[], inNarrow: readonly string[]) => {
      render(crumbs({ currentLabel: "Đơn", items: PATH.slice(0, count) }));

      expect(wide()).toStrictEqual(inWide);
      expect(narrow()).toStrictEqual(inNarrow);
    },
  );

  it("shows the current page alone where there is no page above it", () => {
    render(crumbs({ currentLabel: "Cửa hàng", items: [] }));

    expect(wide()).toStrictEqual(["Cửa hàng"]);
    expect(screen.getByRole("listitem")).toHaveClass("-ms-2");
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("starts at the edge of its place with a page above that is alone", () => {
    render(crumbs({ items: PATH.slice(0, 1) }));

    expect(wide()).toStrictEqual(["Cửa hàng"]);
    expect(screen.getByRole("listitem")).toHaveClass("-ms-2");
  });

  it("has no current page where the app names none", () => {
    const { container } = render(crumbs({ items: PATH.slice(0, 2) }));

    expect(wide()).toStrictEqual(["Cửa hàng", "Kho miền Nam"]);
    expect(container.querySelector("[aria-current]")).toBeNull();
  });

  it("has a separator before each step but the first of each form of the row, and hides them from screen readers", () => {
    const { container } = render(crumbs({ currentLabel: "Bát cơm" }));
    const separators = container.querySelectorAll("[data-part='separator']");

    expect(separators).toHaveLength(3);

    for (const separator of separators) {
      expect(separator).toHaveAttribute("aria-hidden", "true");
    }
  });

  it.each([
    ["narrow", ["Cửa hàng", "Kho miền Nam", "Gốm gia dụng", "Bát đĩa"]],
    ["wide", ["Kho miền Nam", "Gốm gia dụng", "Bát đĩa"]],
  ])(
    "keeps the pages that a %s row leaves out in a menu: %j",
    async (width: string, names: readonly string[]) => {
      expect.assertions(2);

      const user = setupUser();
      render(crumbs({ currentLabel: "Bát cơm" }));

      await user.click(menuButton(width));
      const last = await screen.findByRole("menuitem", { name: "Bát đĩa" });

      expect(wordsAt("[role='menuitem']")).toStrictEqual(names);
      expect(last).toHaveAttribute("href", "/cua-hang/kho/gom/bat");
    },
  );

  it("hands the address of a link to the app's router, in the row and in the menu", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onFollow = vi.fn<(href: string) => void>();
    render(crumbs({ onFollow }));

    const unhandled = fireEvent.click(
      screen.getByRole("link", { name: "Men lam" }),
    );

    expect(unhandled).toBe(false);
    expect(onFollow.mock.calls).toStrictEqual([["/cua-hang/kho/gom/bat/lam"]]);

    await user.click(menuButton("wide"));
    await user.click(
      await screen.findByRole("menuitem", { name: "Kho miền Nam" }),
    );

    expect(onFollow).toHaveBeenLastCalledWith("/cua-hang/kho");
  });

  it("leaves a press with Ctrl to the browser", () => {
    const onFollow = vi.fn<(href: string) => void>();
    // A page of its own, so that jsdom has nowhere to go.
    const items = [{ href: "#kho", label: "Kho miền Nam" }];
    render(crumbs({ items, onFollow }));

    // `fireEvent` says whether the browser still does what it does by itself.
    expect(fireEvent.click(screen.getByRole("link"), { ctrlKey: true })).toBe(
      true,
    );
    expect(onFollow).not.toHaveBeenCalled();
  });

  it("wears the classes of its recipe on each part, and gives its root the app's class, id, ref and data attributes", () => {
    const ref = createRef<HTMLElement>();
    render(
      crumbs({
        className: "mb-4",
        currentLabel: "Bát cơm",
        "data-testid": "duong-dan",
        id: "duong-dan",
        ref,
      }),
    );
    const root = screen.getByRole("navigation");

    expect(ref.current).toBe(root);
    expect(root).toHaveClass("mb-4");
    expect(root).toHaveAttribute("id", "duong-dan");
    expect(root).toHaveAttribute("data-testid", "duong-dan");
    expect(
      unnamedParts(breadcrumbRecipe({ classNames: { root: "mb-4" } })),
    ).toStrictEqual([]);
  });
});
