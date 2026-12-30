import { QrCode, qrCodeRecipe } from "./qr-code.entry.ts";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

const LINK = "https://ghi-chu.example/song-lang-42";

/** The side of a module in the units of the drawing. */
const PIXELS = 10;

/** What a screen reader meets: an image, by its name. */
function code(): HTMLElement {
  return screen.getByRole("img", { name: "Mã QR của ghi chú" });
}

/** The modules that the code draws, as the path of its pattern. */
function modules(): string {
  return code().querySelector("path")?.getAttribute("d") ?? "";
}

/** Where each module that the code draws starts, across and down, in modules. */
function starts(): readonly number[] {
  const all: number[] = [];
  for (const found of modules().matchAll(/M(?<across>\d+),(?<down>\d+)/gu)) {
    const { across, down } = found.groups ?? {};
    all.push(Number(across) / PIXELS, Number(down) / PIXELS);
  }
  return all;
}

/** The side of the whole drawing, in modules. */
function side(): number {
  const box = code().querySelector("svg")?.getAttribute("viewBox") ?? "";
  return Number(box.split(" ").at(-1)) / PIXELS;
}

describe(QrCode, () => {
  it("is an image named by its label, which is not shown", () => {
    const { container } = render(
      <QrCode label="Mã QR của ghi chú" value={LINK} />,
    );

    expect(code()).toBeInTheDocument();
    expect(container).toHaveTextContent("");
  });

  it("leaves the quiet zone of 4 modules at each edge", () => {
    render(<QrCode label="Mã QR của ghi chú" value={LINK} />);

    expect(Math.min(...starts())).toBe(4);
    expect(Math.max(...starts())).toBe(side() - 5);
  });

  it("draws other modules for another value, in the same element", () => {
    const { rerender } = render(
      <QrCode label="Mã QR của ghi chú" value={LINK} />,
    );
    const element = code();
    const before = modules();

    rerender(<QrCode label="Mã QR của ghi chú" value={`${LINK}?v=2`} />);

    expect(code()).toBe(element);
    expect(modules()).not.toBe(before);
  });

  it("wears the classes of its size on each part, by the name Ark UI gives it", () => {
    render(
      <QrCode
        className="mx-auto"
        label="Mã QR của ghi chú"
        size="sm"
        value={LINK}
      />,
    );
    const classes = qrCodeRecipe({
      classNames: { root: "mx-auto" },
      size: "sm",
    });

    expect(code().className).toBe(classes.root);
    expect(unnamedParts(classes)).toStrictEqual([]);
  });

  it("takes an id, a ref and the app's data attributes, which replace none of its own", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <QrCode
        data-part="khac"
        data-testid="ma-qr"
        id="ma-qr"
        label="Mã QR của ghi chú"
        ref={ref}
        value={LINK}
      />,
    );

    expect(ref.current).toBe(screen.getByTestId("ma-qr"));
    expect(ref.current).toHaveAttribute("id", "ma-qr");
    expect(ref.current).toHaveAttribute("data-part", "root");
  });
});
