import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { FLOWING_WORDS } from "./virtual-data-table-words.cases.tsx";
import type { ReactNode } from "react";
import { VirtualDataTable } from "./virtual-data-table.entry.ts";
import type { VirtualDataTableBaseProps } from "./virtual-data-table.entry.ts";
import { dataTableRecipe } from "#src/data-table/data-table.entry.ts";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// What scrolling draws, and that the box keeps its place, are tested in
// a browser (`apps/site/browser/virtual-data-table.test.ts`): in jsdom no
// box has a height, so that a test here says how tall it is.

/** A row of these tests. */
interface Line {
  readonly id: string;
}

type LineProps = VirtualDataTableBaseProps<Line, object>;

/** The box of the table, and a row of it, in px. */
const BOX = 450;
const ROW = 45;

const COLUMNS: LineProps["columns"] = [
  {
    cell: (line: Line) => line.id,
    header: "Mã",
    id: "id",
    narrow: "title",
    value: (line: Line) => line.id,
  },
];

const QUERY: LineProps["query"] = {
  filters: {},
  page: 1,
  pageSize: 50,
  search: "",
};

/** As many lines as `count`. */
function linesOf(count: number): readonly Line[] {
  return Array.from({ length: count }, (_none: unknown, at: number) => ({
    id: `HD ${at + 1}`,
  }));
}

function ignore(): void {
  // The test reads what is drawn, or gives a spy of its own.
}

/** A table of `count` lines, in a box that has a height. */
function Lines(props: {
  readonly count: number;
  readonly more?: LineProps["more"];
  readonly onMore?: () => void;
  readonly rowCount?: number;
}): ReactNode {
  return (
    <VirtualDataTable
      columns={COLUMNS}
      empty="Chưa có gì."
      label="Hóa đơn"
      more={props.more ?? "end"}
      onMore={props.onMore ?? ignore}
      onQueryChange={ignore}
      query={QUERY}
      rowCount={props.rowCount}
      rowId={(line: Line) => line.id}
      rowName={(line: Line) => line.id}
      rows={linesOf(props.count)}
      words={FLOWING_WORDS}
    />
  );
}

/** Gives the box and its rows the heights that a browser would. */
function layOut(): void {
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(BOX);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(ROW);
}

describe(VirtualDataTable, () => {
  it("draws the rows near those in sight alone, and tells a screen reader how many there are", () => {
    layOut();
    render(<Lines count={10_000} rowCount={10_000} />);

    expect(screen.getByRole("table")).toHaveAttribute("aria-rowcount", "10001");
    expect(screen.getByRole("rowheader", { name: "HD 1" })).toBeInTheDocument();
    expect(screen.getAllByRole("rowheader").length).toBeLessThan(50);
    expect(screen.getByText("10.000 đơn")).toBeVisible();
  });

  it("asks for more rows once for each answer, while there are some and the last is near", () => {
    layOut();
    const more = vi.fn<() => void>();
    const { rerender } = render(<Lines count={5} more="ready" onMore={more} />);

    expect(more).toHaveBeenCalledOnce();

    // An app that makes the function again on each render asks no more often.
    rerender(
      <Lines
        count={5}
        more="ready"
        onMore={() => {
          more();
        }}
      />,
    );

    expect(more).toHaveBeenCalledOnce();

    rerender(<Lines count={5} more="loading" onMore={more} />);

    expect(more).toHaveBeenCalledOnce();

    rerender(<Lines count={8} more="ready" onMore={more} />);

    expect(more).toHaveBeenCalledTimes(2);
  });

  it.each(["end", "loading", "failed"] as const)(
    "asks for nothing of its own accord while more is %s",
    (state) => {
      layOut();
      const more = vi.fn<() => void>();
      render(<Lines count={5} more={state} onMore={more} />);

      expect(more).not.toHaveBeenCalled();
    },
  );

  it("draws no row and asks for nothing where it is hidden", () => {
    const more = vi.fn<() => void>();
    const { rerender } = render(
      <Lines count={500} more="ready" onMore={more} />,
    );
    rerender(<Lines count={5} more="ready" onMore={more} />);

    expect(screen.queryByRole("rowheader")).not.toBeInTheDocument();
    expect(more).not.toHaveBeenCalled();
  });

  it("does not ask while the last row is far", () => {
    layOut();
    const more = vi.fn<() => void>();
    render(<Lines count={500} more="ready" onMore={more} />);

    expect(more).not.toHaveBeenCalled();
  });

  it("says in its last row that more failed to load, with a button that asks again", async () => {
    expect.assertions(2);

    layOut();
    const user = setupUser();
    const more = vi.fn<() => void>();
    render(<Lines count={5} more="failed" onMore={more} />);

    expect(
      screen.getByRole("cell", { name: /Không tải thêm được\./u }),
    ).toBeVisible();

    await user.click(screen.getByRole("button", { name: FLOWING_WORDS.retry }));

    expect(more).toHaveBeenCalledOnce();
  });

  it("names the room of the rows out of sight, and the row that says there are more", () => {
    layOut();
    const own = dataTableRecipe({ virtual: true });
    const { rerender } = render(<Lines count={500} />);

    expect(unnamedParts({ spacer: own.spacer })).toStrictEqual([]);

    rerender(<Lines count={5} more="loading" />);

    expect(unnamedParts({ more: own.more })).toStrictEqual([]);
  });
});
