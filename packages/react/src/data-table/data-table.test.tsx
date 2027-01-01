import { BILLS, COLUMNS, FIRST, Still } from "./data-table-bills.cases.tsx";
import type { Bill, BillProps } from "./data-table-bills.cases.tsx";
import type {
  DataTableLayout,
  DataTableQuery,
  DataTableSelection,
} from "./data-table.entry.ts";
import { NOTHING_SELECTED, queryRows } from "./data-table.entry.ts";
import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import { act, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MenuItem } from "#src/menu/menu-item.tsx";
import type { ReactNode } from "react";
import { WORDS } from "./data-table-words.cases.tsx";
import { expectLogged } from "@gom/vitest-config/log";
import { setupUser } from "@gom/vitest-config/user";
import { useState } from "react";

// Widths, pins, the narrow list, a drag of an edge and every color are
// tested in a browser (`apps/site/browser/data-table.test.ts`): jsdom
// lays nothing out, so here the wide and the narrow controls both stand.

/** How long the typing rests before the rows are asked for, in ms. */
const REST_MS = 300;

/** A table of the five bills that an app holds and answers itself. `onAsk` hears each query. */
function Held(props: {
  readonly onAsk?: (query: DataTableQuery) => void;
  readonly onLayout?: (layout: DataTableLayout) => void;
  readonly onPick?: (selected: DataTableSelection) => void;
  readonly pageSize?: number;
}): ReactNode {
  const [query, setQuery] = useState<DataTableQuery>({
    ...FIRST,
    pageSize: props.pageSize ?? FIRST.pageSize,
  });
  const [layout, setLayout] = useState<DataTableLayout>({});
  const [selected, setSelected] =
    useState<DataTableSelection>(NOTHING_SELECTED);
  const { rowCount, rows } = queryRows(BILLS, COLUMNS, query);
  return (
    <Still
      layout={layout}
      onLayoutChange={(next: DataTableLayout) => {
        setLayout(next);
        props.onLayout?.(next);
      }}
      onQueryChange={(next: DataTableQuery) => {
        setQuery(next);
        props.onAsk?.(next);
      }}
      onSelectedChange={(next: DataTableSelection) => {
        setSelected(next);
        props.onPick?.(next);
      }}
      query={query}
      rowCount={rowCount}
      rows={rows}
      selectAll="matching"
      selected={selected}
    />
  );
}

/** The names of the bills that are shown, in order. */
function shown(): readonly (string | null)[] {
  return screen
    .queryAllByRole("rowheader")
    .map((cell: Element) => cell.textContent);
}

/** The header of the column named `name`. */
function head(name: string): HTMLElement {
  return screen.getByRole("columnheader", { name: new RegExp(name, "u") });
}

function checkbox(name: string): HTMLElement {
  return screen.getByRole("checkbox", { name });
}

/** Lets the announcer say what it was given. */
function speak(): void {
  act(() => {
    vi.advanceTimersByTime(READY_AFTER_MS);
  });
}

describe("the rows of a DataTable", () => {
  it("are in a table named by its label, each named by its title, under the header of each column", () => {
    render(<Held />);
    const table = screen.getByRole("table", { name: "Hóa đơn" });

    expect(table).toHaveAttribute("aria-rowcount", "6");
    expect(shown()).toStrictEqual(["Đỗ Ánh", "An Bình"]);
    expect(
      within(table)
        .getAllByRole("row")
        .map((row: Element) => row.getAttribute("aria-rowindex")),
    ).toStrictEqual(["1", "2", "3"]);
  });

  it("are placeholders, as many as a page has, before the first answer", () => {
    render(<Still rows={undefined} />);

    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
    expect(document.querySelectorAll("tbody tr")).toHaveLength(FIRST.pageSize);
    // A header with no words would name nothing.
    expect(shown()).toStrictEqual([]);
  });

  it("stay while the next answer is on its way", () => {
    render(<Still busy rowCount={5} rows={BILLS.slice(0, 2)} />);

    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
    expect(shown()).toStrictEqual(["Đỗ Ánh", "An Bình"]);
    expect(document.querySelector("[data-part=busy-line]")).toBeInTheDocument();
  });

  it("give way to the app's words when none match", () => {
    render(<Still rowCount={0} rows={[]} />);

    expect(
      screen.getByRole("cell", { name: "Chưa có hóa đơn nào." }),
    ).toBeVisible();
    expect(screen.queryByText(/trong/u)).not.toBeInTheDocument();
  });

  it("give way to what went wrong, with a button that asks again", async () => {
    expect.assertions(2);

    const user = setupUser();
    const again = vi.fn<() => void>();
    render(<Still error="Mất mạng." onRetry={again} rows={undefined} />);

    expect(screen.getByRole("cell")).toHaveTextContent(
      `${WORDS.failed}Mất mạng.`,
    );

    await user.click(screen.getByRole("button", { name: WORDS.retry }));

    expect(again).toHaveBeenCalledOnce();
  });

  it("stay under what went wrong with the next answer", () => {
    render(<Still error="Mất mạng." rowCount={5} rows={BILLS.slice(0, 2)} />);

    expect(screen.getByText("Mất mạng.")).toBeVisible();
    expect(shown()).toStrictEqual(["Đỗ Ánh", "An Bình"]);
  });

  it("lead from a page past the last one back to it", async () => {
    expect.assertions(1);

    const user = setupUser();
    const ask = vi.fn<(query: DataTableQuery) => void>();
    const query = { ...FIRST, page: 9 };
    render(<Still onQueryChange={ask} query={query} rowCount={5} rows={[]} />);

    await user.click(screen.getByRole("button", { name: WORDS.lastPage }));

    expect(ask).toHaveBeenCalledExactlyOnceWith({ ...FIRST, page: 3 });
  });
});

describe("the query of a DataTable", () => {
  it("is asked for once the typing rests, from page 1, and once", async () => {
    expect.assertions(3);

    vi.useFakeTimers();
    const user = setupUser();
    const ask = vi.fn<(query: DataTableQuery) => void>();
    render(<Held onAsk={ask} />);
    await user.click(screen.getByRole("button", { name: "Trang 2" }));
    ask.mockClear();

    await user.type(screen.getByRole("searchbox"), "anh");

    expect(ask).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(REST_MS);
    });

    expect(ask).toHaveBeenCalledExactlyOnceWith({ ...FIRST, search: "anh" });
    expect(shown()).toStrictEqual(["Đỗ Ánh"]);
  });

  it("is asked for at once by Enter, once for the same words, and by an empty field", async () => {
    expect.assertions(3);

    const user = setupUser();
    const ask = vi.fn<(query: DataTableQuery) => void>();
    render(<Held onAsk={ask} />);
    const field = screen.getByRole("searchbox");

    await user.type(field, "minh{Enter}{Enter}");

    expect(ask).toHaveBeenLastCalledWith({ ...FIRST, search: "minh" });

    await user.clear(field);

    expect(ask).toHaveBeenLastCalledWith(FIRST);
    expect(ask).toHaveBeenCalledTimes(2);
  });

  it("sorts by a header, first the way the column says and then the other, from page 1", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(<Held />);
    const sort = within(head("Tổng")).getByRole("button", { name: "Tổng" });
    await user.click(screen.getByRole("button", { name: "Trang 2" }));

    await user.click(sort);

    expect(head("Tổng")).toHaveAttribute("aria-sort", "descending");
    expect(shown()).toStrictEqual(["Cao Minh", "Ân Phúc"]);

    await user.click(sort);

    expect(head("Tổng")).toHaveAttribute("aria-sort", "ascending");
    expect(shown()).toStrictEqual(["An Bình", "Dương Huệ"]);
  });

  it("is said once its answer is here, with its order and its rows, and not when the table is first drawn", async () => {
    expect.assertions(2);

    vi.useFakeTimers();
    const user = setupUser();
    render(<Held />);
    speak();

    expect(said("polite")).toStrictEqual([]);

    await user.click(
      within(head("Tổng")).getByRole("button", { name: "Tổng" }),
    );
    speak();

    expect(said("polite")).toStrictEqual(["Tổng: Cao nhất trước. 1–2 trong 5"]);
  });

  it("turns by the cursors that the server gave", async () => {
    expect.assertions(3);

    const user = setupUser();
    const ask = vi.fn<(query: DataTableQuery) => void>();
    render(
      <Still
        onQueryChange={ask}
        pages={{ next: "sau" }}
        rows={BILLS.slice(0, 2)}
      />,
    );

    expect(screen.getByRole("table")).toHaveAttribute("aria-rowcount", "-1");
    expect(
      screen.getByRole("button", { name: WORDS.previous }),
    ).toHaveAttribute("aria-disabled", "true");

    await user.click(screen.getByRole("button", { name: WORDS.next }));

    expect(ask).toHaveBeenCalledExactlyOnceWith({
      ...FIRST,
      cursor: "sau",
      page: 2,
    });
  });
});

describe("the selection of a DataTable", () => {
  it("holds the rows of every page, and says how many are on another", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held />);
    await user.click(checkbox("Chọn Đỗ Ánh"));
    await user.click(screen.getByRole("button", { name: "Trang 2" }));
    await user.click(checkbox("Chọn Cao Minh"));

    expect(
      screen.getByRole("group", { name: WORDS.selection }),
    ).toHaveTextContent("2 đã chọn, 1 ở trang khác");
    expect(checkbox(WORDS.selectPage)).toBePartiallyChecked();
  });

  it("takes every row between two with Shift", async () => {
    expect.assertions(1);

    const user = setupUser();
    const pick = vi.fn<(selected: DataTableSelection) => void>();
    render(<Held onPick={pick} pageSize={5} />);
    await user.click(checkbox("Chọn An Bình"));
    await user.keyboard("{Shift>}");
    await user.click(checkbox("Chọn Ân Phúc"));

    expect(pick).toHaveBeenLastCalledWith({
      ids: ["b", "c", "d", "e"],
      kind: "rows",
    });
  });

  it("takes every row that matches once the page is selected, by what matched and not by its ids", async () => {
    expect.assertions(3);

    const user = setupUser();
    const pick = vi.fn<(selected: DataTableSelection) => void>();
    render(<Held onPick={pick} />);
    await user.click(checkbox(WORDS.selectPage));
    await user.click(screen.getByRole("button", { name: "Chọn cả 5" }));

    expect(pick).toHaveBeenLastCalledWith({
      except: [],
      kind: "matching",
      match: { filters: {}, search: "" },
    });
    expect(checkbox("Chọn An Bình")).toBeChecked();

    await user.click(checkbox("Chọn An Bình"));

    expect(
      screen.getByRole("group", { name: WORDS.selection }),
    ).toHaveTextContent("4 trong 5 đơn khớp");
  });

  it("is handed to its actions, and cleared by its button", async () => {
    expect.assertions(2);

    const user = setupUser();
    const clear = vi.fn<(selected: DataTableSelection) => void>();
    const actions = vi
      .fn<NonNullable<BillProps["bulkActions"]>>()
      .mockReturnValue("Việc");
    const selected = { ids: ["a"], kind: "rows" } as const;
    render(
      <Still
        bulkActions={actions}
        onSelectedChange={clear}
        rowCount={5}
        rows={BILLS}
        selected={selected}
      />,
    );

    expect(actions).toHaveBeenLastCalledWith(selected, 1);

    await user.click(screen.getByRole("button", { name: WORDS.clear }));

    expect(clear).toHaveBeenCalledExactlyOnceWith(NOTHING_SELECTED);
  });
});

describe("the columns of a DataTable", () => {
  it("are pinned from the menu of each, the title with them", async () => {
    expect.assertions(1);

    const user = setupUser();
    const arrange = vi.fn<(layout: DataTableLayout) => void>();
    render(<Held onLayout={arrange} />);
    await user.click(
      screen.getByRole("button", { name: WORDS.columnMenu("Tổng") }),
    );
    await user.click(
      await screen.findByRole("menuitemradio", { name: WORDS.pinStart }),
    );

    expect(arrange).toHaveBeenLastCalledWith({
      pinned: { end: [], start: ["who", "total"] },
    });
  });

  it("keep the title, which no menu hides", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held />);
    await user.click(
      screen.getByRole("button", { name: WORDS.columnMenu("Khách") }),
    );
    await screen.findByRole("menu");

    expect(
      screen.queryByRole("menuitem", { name: WORDS.hide }),
    ).not.toBeInTheDocument();
  });

  it("warn whoever makes them again on each render", () => {
    const { rerender } = render(<Still rows={BILLS} />);
    for (let draw = 0; draw < 5; draw += 1) {
      rerender(<Still columns={[...COLUMNS]} rows={BILLS} />);
    }

    expect(shown()).toHaveLength(BILLS.length);

    expectLogged("warn", /new array of `columns` on each render/u);
  });
});

describe("the menu of a row", () => {
  it("is named by the row, holds the app's items, and is drawn only once it opens", async () => {
    expect.assertions(2);

    const user = setupUser();
    const remove = vi.fn<(id: string) => void>();
    const items = vi.fn<NonNullable<BillProps["rowActions"]>>(
      (bill: Bill): ReactNode => (
        <MenuItem
          onSelect={() => {
            remove(bill.id);
          }}
        >
          Xóa
        </MenuItem>
      ),
    );
    render(<Still rowActions={items} rowCount={5} rows={BILLS} />);

    expect(items).not.toHaveBeenCalled();

    await user.click(
      screen.getByRole("button", { name: WORDS.rowActions("Cao Minh") }),
    );
    await user.click(await screen.findByRole("menuitem", { name: "Xóa" }));

    expect(remove).toHaveBeenCalledExactlyOnceWith("c");
  });
});
