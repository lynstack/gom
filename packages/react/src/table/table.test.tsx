import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  tableRecipe,
} from "./table.entry.ts";
import type { TableProps } from "./table.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Where the header sticks, what scrolls and every measure is tested in a
// browser (`apps/site/browser/table.test.ts`): jsdom lays nothing out.

/** A row that `name` names, with an amount. */
function rowOf(name: string): ReactElement {
  return (
    <TableRow>
      <TableHead scope="row">{name}</TableHead>
      <TableCell numeric>960.000 ₫</TableCell>
    </TableRow>
  );
}

/** A row that holds a button. */
function withButton(): ReactElement {
  const action = <button type="button">Thu hồi</button>;
  return (
    <TableRow>
      <TableCell>{action}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactElement {
  return (
    <TableRow>
      <TableHead>Khoản</TableHead>
      <TableHead numeric>Số tiền</TableHead>
    </TableRow>
  );
}

/** The costs of a month, with their total, in the look that a test gives. */
function costs(look: Partial<TableProps> = {}): ReactElement {
  return (
    <Table
      labelHidden={look.labelHidden}
      label="Chi phí"
      size={look.size}
      variant={look.variant}
    >
      <TableHeader>{columns()}</TableHeader>
      <TableBody>{rowOf("Cà phê")}</TableBody>
      <TableFooter>{rowOf("Tổng")}</TableFooter>
    </Table>
  );
}

/** The box around the table, which scrolls. */
function box(): Element {
  const root = document.querySelector("[data-part=root]");
  if (root === null) {
    throw new Error("The page has no table.");
  }
  return root;
}

/** Makes every element wider inside than outside, as one that scrolls sideways is. */
function scrollSideways(): void {
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(500);
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
}

describe(Table, () => {
  it("is a table named by its label, whose rows and columns have names", () => {
    render(costs());
    const table = screen.getByRole("table", { name: "Chi phí" });

    expect(
      within(table)
        .getAllByRole("columnheader")
        .map((head: Element) => head.textContent),
    ).toStrictEqual(["Khoản", "Số tiền"]);
    expect(
      within(table)
        .getAllByRole("rowheader")
        .map((head: Element) => head.textContent),
    ).toStrictEqual(["Cà phê", "Tổng"]);
    expect(within(table).getAllByRole("cell")).toHaveLength(2);
  });

  it("keeps its name where the label is hidden", () => {
    render(costs({ labelHidden: true }));

    expect(screen.getByRole("table", { name: "Chi phí" })).toBeInTheDocument();
    expect(screen.getByText("Chi phí").parentElement).toHaveClass("sr-only");
  });

  it("names every part on the page", () => {
    render(costs());
    const { cell, head, ...parts } = tableRecipe();
    const numeric = tableRecipe({ numeric: true });

    expect(unnamedParts({ ...parts, cell: numeric.cell, head })).toStrictEqual(
      [],
    );
    expect(document.querySelectorAll("[data-part=row]")).toHaveLength(3);
    expect(cell).not.toBe(numeric.cell);
  });

  it("tells its cells how it looks, plain and 45 px a row when nothing is chosen", () => {
    const { rerender } = render(costs());

    expect(box()).toHaveAttribute("data-variant", "plain");
    expect(box()).toHaveAttribute("data-size", "md");

    rerender(costs({ size: "sm", variant: "card" }));

    expect(box()).toHaveAttribute("data-variant", "card");
    expect(box()).toHaveAttribute("data-size", "sm");
  });

  it("is no region and takes no focus while it holds all its columns", () => {
    render(costs());

    expect(box()).not.toHaveAttribute("role");
    expect(box()).not.toHaveAttribute("tabindex");
    expect(box()).not.toHaveAttribute("aria-labelledby");
  });

  it("is a region with the name of the table, which takes the focus, while it scrolls sideways", () => {
    scrollSideways();
    render(costs());

    expect(screen.getByRole("region", { name: "Chi phí" })).toBe(box());
    expect(box()).toHaveAttribute("tabindex", "0");
  });

  it("takes no focus while it scrolls and holds a button, which the focus reaches", () => {
    scrollSideways();
    render(
      <Table label="Thiết bị">
        <TableBody>{withButton()}</TableBody>
      </Table>,
    );

    expect(box()).not.toHaveAttribute("tabindex");
    expect(screen.queryByRole("region")).toBeNull();
  });

  it("hands the app's ref, id, data attributes and classes to the box that scrolls, which keeps its own name", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Table
        className="max-h-96"
        data-part="của-app"
        data-size="của-app"
        data-testid="bảng"
        id="bang"
        label="Chi phí"
        ref={ref}
      >
        <TableBody>{rowOf("Cà phê")}</TableBody>
      </Table>,
    );

    expect(ref.current).toBe(box());
    expect(box()).toHaveAttribute("id", "bang");
    expect(box()).toHaveAttribute("data-testid", "bảng");
    expect(box()).toHaveAttribute("data-size", "md");
    expect(box()).toHaveClass("max-h-96");
  });

  it("is whole in the HTML of a server", () => {
    const html = renderToStaticMarkup(costs());

    expect(html).toContain("<caption");
    expect(html).toContain('scope="row"');
    expect(html).not.toContain("tabindex");
  });
});

describe("the parts of a Table", () => {
  it("name a column when nothing is said, and take a native attribute and classes", () => {
    const head = (
      <TableHead aria-sort="ascending" className="w-40">
        Khoản
      </TableHead>
    );
    render(
      <Table label="Chi phí">
        <TableHeader>
          <TableRow>{head}</TableRow>
        </TableHeader>
      </Table>,
    );

    expect(screen.getByRole("columnheader")).toHaveAttribute("scope", "col");
    expect(screen.getByRole("columnheader")).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
    expect(screen.getByRole("columnheader")).toHaveClass("w-40");
  });

  it("hand a cell its ref, its span and its classes, and it keeps its own name", () => {
    const ref = createRef<HTMLTableCellElement>();
    const none = (
      <TableCell
        className="text-center"
        colSpan={2}
        data-part="của-app"
        ref={ref}
      >
        Chưa có gì
      </TableCell>
    );
    render(
      <Table label="Chi phí">
        <TableBody>
          <TableRow>{none}</TableRow>
        </TableBody>
      </Table>,
    );
    const cell = screen.getByRole("cell", { name: "Chưa có gì" });

    expect(ref.current).toBe(cell);
    expect(cell).toHaveAttribute("colspan", "2");
    expect(cell).toHaveAttribute("data-part", "cell");
    expect(cell).toHaveClass("text-center");
  });

  it("hand each group of rows, and each row, its id and its classes", () => {
    render(
      <Table label="Chi phí">
        <TableHeader className="của-app" id="dau">
          <TableRow className="của-app" id="dong">
            {undefined}
          </TableRow>
        </TableHeader>
        <TableBody className="của-app" id="than">
          {rowOf("Cà phê")}
        </TableBody>
        <TableFooter className="của-app" id="cuoi">
          {rowOf("Tổng")}
        </TableFooter>
      </Table>,
    );

    expect(
      [...document.querySelectorAll(".của-app")].map((part: Element) => [
        part.id,
        part.localName,
        part.attributes.getNamedItem("data-part")?.value,
      ]),
    ).toStrictEqual([
      ["dau", "thead", "header"],
      ["dong", "tr", "row"],
      ["than", "tbody", "body"],
      ["cuoi", "tfoot", "footer"],
    ]);
  });
});
