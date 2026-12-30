import type { ReactElement, ReactNode } from "react";
import { createElement, createRef, useState } from "react";
import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Pagination, paginationRecipe } from "./pagination.entry.ts";
import type { PaginationProps } from "./pagination.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// What a narrow place shows in place of the pages, and every measure, is
// tested in a browser (`apps/site/browser/pagination.test.ts`): jsdom
// lays nothing out, so here both the pages and their number are read.

/** The words of the pagination of these tests. */
const WORDS = {
  label: "Các trang hóa đơn",
  nextLabel: "Trang sau",
  pageLabel: (page: number): string => `Trang ${page}`,
  previousLabel: "Trang trước",
} as const;

/** The address of a page. */
function hrefOf(page: number): string {
  return `/hoa-don?trang=${page}`;
}

/** Does nothing with the page that the user selects. */
function ignore(): void {
  // The test reads what is drawn, or gives a spy of its own.
}

/** What a test says of the pagination that it draws: 12 of 24 pages when it says nothing. */
type Said = Partial<PaginationProps>;

/** A pagination of buttons, but for what `said` says. */
function buttons(
  said: Omit<Said, "pageHref"> & {
    readonly onPageChange?: (page: number) => void;
  } = {},
): ReactElement {
  return createElement(Pagination, {
    ...WORDS,
    onPageChange: ignore,
    page: 12,
    pageCount: 24,
    ...said,
  });
}

/** A pagination of links, but for what `said` says. */
function links(said: Omit<Said, "pageHref"> = {}): ReactElement {
  return createElement(Pagination, {
    ...WORDS,
    page: 12,
    pageCount: 24,
    pageHref: hrefOf,
    ...said,
  });
}

/** A pagination of 24 pages that moves as the user asks. */
function Moving(props: { readonly start: number }): ReactNode {
  const [page, setPage] = useState(props.start);
  return buttons({ onPageChange: setPage, page });
}

/** The control named `name`, a button or a link. */
function control(
  name: string,
  role: "button" | "link" = "button",
): HTMLElement {
  return screen.getByRole(role, { name });
}

/** Presses the link named `name` as `init` says, and tells whether the browser was left to follow it. */
function followed(
  name: string,
  init: Readonly<Record<string, boolean>> = {},
): boolean {
  const link = control(name, "link");
  const press = createEvent.click(link, init);
  // Nothing follows an address in a test: the page would leave it.
  let left = false;
  document.addEventListener(
    "click",
    (event: {
      readonly defaultPrevented: boolean;
      readonly preventDefault: () => void;
    }) => {
      left = !event.defaultPrevented;
      event.preventDefault();
    },
    { once: true },
  );
  fireEvent(link, press);
  return left;
}

describe(Pagination, () => {
  it("is a navigation named by its label, with a list of pages between two arrows, the current one marked", () => {
    render(buttons());

    expect(
      screen.getByRole("navigation", { name: "Các trang hóa đơn" }),
    ).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("button")
        .map((one: Element) => one.getAttribute("aria-label")),
    ).toStrictEqual([
      "Trang trước",
      "Trang 1",
      "Trang 11",
      "Trang 12",
      "Trang 13",
      "Trang 24",
      "Trang sau",
    ]);
    expect(control("Trang 12")).toHaveAttribute("aria-current", "page");
    expect(document.querySelectorAll("[aria-current]")).toHaveLength(1);
  });

  it("names every part on the page", () => {
    render(buttons());

    expect(unnamedParts(paginationRecipe())).toStrictEqual([]);
  });

  it("hides the dots of a gap from a screen reader, and says the number of the page where the pages have no room", () => {
    render(buttons());

    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(document.querySelector("[data-part=status]")).toHaveTextContent(
      /^12 \/ 24$/u,
    );
  });

  it("has no number in place of four pages or fewer, which fit a phone", () => {
    const { rerender } = render(buttons({ page: 1, pageCount: 4 }));

    expect(document.querySelector("[data-part=status]")).toBeNull();

    rerender(buttons({ page: 1, pageCount: 5 }));

    expect(document.querySelector("[data-part=status]")).not.toBeNull();
  });

  it.each([1, 0, -1, Number.NaN])(
    "draws nothing for %d pages",
    (pageCount: number) => {
      const { container } = render(buttons({ page: 1, pageCount }));

      expect(container).toBeEmptyDOMElement();
    },
  );

  it.each([
    [99, "Trang 24"],
    [Number.NaN, "Trang 1"],
  ])("takes page %d as %s, the nearest there is", (page, name) => {
    render(buttons({ page }));

    expect(control(name)).toHaveAttribute("aria-current", "page");
  });

  it("asks for the page that is pressed, for the one before and the one after, and for none when the current one is", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onPageChange = vi.fn<(page: number) => void>();
    render(buttons({ onPageChange }));

    await user.click(control("Trang 24"));
    await user.click(control("Trang trước"));
    await user.click(control("Trang sau"));
    await user.click(control("Trang 12"));

    expect(onPageChange.mock.calls).toStrictEqual([[24], [11], [13]]);
  });

  it("keeps the focus on the arrow at the last page, exposed as disabled, where a press asks for nothing", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(<Moving start={23} />);
    control("Trang sau").focus();

    await user.keyboard("{Enter}{Enter}{Enter}");

    expect(control("Trang 24")).toHaveAttribute("aria-current", "page");
    expect(control("Trang sau")).toHaveFocus();
    expect(control("Trang sau")).toHaveAttribute("aria-disabled", "true");
    expect(control("Trang trước")).not.toHaveAttribute("aria-disabled");
  });

  it("keeps the focus on the page that was pressed, as the others move around it", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(<Moving start={1} />);

    await user.click(control("Trang 5"));

    expect(control("Trang 5")).toHaveFocus();
    expect(control("Trang 5")).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("button", { name: "Trang 2" })).toBeNull();
  });

  it("submits no form it stands in", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onSubmit = vi.fn<() => void>();
    render(
      <form onSubmit={onSubmit}>{buttons({ page: 2, pageCount: 4 })}</form>,
    );

    await user.click(control("Trang 3"));
    await user.click(control("Trang sau"));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("hands the app's ref, id, data attributes and classes to the navigation, which keeps its own name", () => {
    const ref = createRef<HTMLElement>();
    render(
      buttons({
        className: "justify-end",
        "data-part": "của-app",
        "data-testid": "trang",
        id: "trang",
        page: 1,
        pageCount: 4,
        ref,
      }),
    );
    const root = screen.getByRole("navigation");

    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute("id", "trang");
    expect(root).toHaveAttribute("data-testid", "trang");
    expect(root).toHaveAttribute("data-part", "root");
    expect(root).toHaveClass("justify-end");
  });
});

describe("a Pagination of links", () => {
  it("gives each page and each arrow the address of its page, which the browser follows", () => {
    render(links());

    expect(screen.queryByRole("button")).toBeNull();
    expect(
      screen
        .getAllByRole("link")
        .map((one: Element) => one.getAttribute("href")),
    ).toStrictEqual([11, 1, 11, 12, 13, 24, 13].map((page) => hrefOf(page)));
    expect(followed("Trang 13")).toBe(true);
  });

  it("keeps an arrow past the end a link that is disabled, with no address, which takes the focus and does nothing", () => {
    render(links({ page: 1 }));
    const previous = control("Trang trước", "link");

    expect(previous).not.toHaveAttribute("href");
    expect(previous).toHaveAttribute("aria-disabled", "true");
    expect(previous).toHaveAttribute("tabindex", "0");
    expect(followed("Trang trước")).toBe(false);
    expect(control("Trang sau", "link")).not.toHaveAttribute("tabindex");
  });

  it("with onPageChange too, asks the app for the page of a plain press, and loads no address", () => {
    const onPageChange = vi.fn<(page: number) => void>();
    render(links({ onPageChange }));

    expect(followed("Trang 13")).toBe(false);
    expect(followed("Trang 12")).toBe(false);
    expect(onPageChange.mock.calls).toStrictEqual([[13]]);
  });

  it.each(["altKey", "ctrlKey", "metaKey", "shiftKey"] as const)(
    "with onPageChange too, leaves a press with %s to the browser, which opens a tab",
    (key) => {
      const onPageChange = vi.fn<(page: number) => void>();
      render(links({ onPageChange }));

      expect(followed("Trang 13", { [key]: true })).toBe(true);
      expect(onPageChange).not.toHaveBeenCalled();
    },
  );

  it("is whole in the HTML of a server", () => {
    const html = renderToStaticMarkup(links({ page: 2, pageCount: 4 }));

    expect(html).toContain('href="/hoa-don?trang=3"');
    expect(html).toContain('aria-current="page"');
  });
});

describe("the props of a Pagination", () => {
  it("refuse one whose pages lead nowhere", () => {
    // @ts-expect-error -- Neither onPageChange nor pageHref.
    const props: PaginationProps = { ...WORDS, page: 1, pageCount: 4 };

    expect(props.pageCount).toBe(4);
  });
});
