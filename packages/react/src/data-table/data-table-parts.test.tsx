import { BILLS, FIRST, Still, ignore } from "./data-table-bills.cases.tsx";
import { DataTable, dataTableRecipe } from "./data-table.entry.ts";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { Bill } from "./data-table-bills.cases.tsx";
import { MenuItem } from "#src/menu/menu-item.tsx";
import type { ReactNode } from "react";
import { WORDS } from "./data-table-words.cases.tsx";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

/** The menu of a row, for a test that reads its button alone. */
function actionsOf(bill: Bill): ReactNode {
  return <MenuItem onSelect={ignore}>{bill.id}</MenuItem>;
}

/** The parts of the recipe that the page does not name. */
function missing(): readonly string[] {
  return unnamedParts(dataTableRecipe());
}

describe(DataTable, () => {
  it("puts its ref, its id and the app's data on its root, whose part keeps its name", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Still
        data-part="khác"
        data-testid="hoa-don"
        id="hoa-don"
        ref={ref}
        rows={BILLS}
      />,
    );

    expect(ref.current).toBe(screen.getByTestId("hoa-don"));
    expect(ref.current).toHaveAttribute("id", "hoa-don");
    expect(ref.current).toHaveAttribute("data-part", "root");
  });

  it("names each part, but for the pages, which are a Pagination with names of its own", async () => {
    expect.assertions(1);

    const user = setupUser();
    const { rerender } = render(
      <Still
        busy
        layout={{ hidden: ["total"] }}
        pageSizes={[2, 5]}
        query={{ ...FIRST, search: "a" }}
        rowActions={actionsOf}
        rowCount={5}
        rows={BILLS}
        selectAll="page"
        selected={{ ids: ["a"], kind: "rows" }}
      />,
    );
    await user.click(
      screen.getByRole("button", {
        name: new RegExp(`^${WORDS.columns}`, "u"),
      }),
    );
    const withRows = missing();
    rerender(<Still pages={{}} rows={BILLS} />);
    const byCursor = missing();
    rerender(<Still rows={undefined} />);
    const loading = missing();
    rerender(<Still error="Mất mạng." rows={undefined} />);
    const failed = missing();
    rerender(<Still error="Mất mạng." rows={BILLS} />);
    const stale = missing();

    // `spacer` and `more` are parts of a virtual table, and its test names them.
    expect(
      withRows.filter((part: string) =>
        [byCursor, loading, failed, stale].every((other: readonly string[]) =>
          other.includes(part),
        ),
      ),
    ).toStrictEqual(["spacer", "more", "pages"]);
  });
});
