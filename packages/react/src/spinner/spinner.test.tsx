import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Spinner, spinnerRecipe } from "./spinner.tsx";

/** The spinner that stands before `word`, in the line that holds both. */
function spinnerBefore(word: string): Element | null {
  return screen.getByText(word).firstElementChild;
}

describe(Spinner, () => {
  it("is an svg, hidden from screen readers, with no role and no live region", () => {
    render(
      <p>
        <Spinner />
        Đang lưu…
      </p>,
    );

    const spinner = spinnerBefore("Đang lưu…");

    expect(spinner?.tagName).toBe("svg");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).not.toHaveAttribute("role");
    expect(spinner).not.toHaveAttribute("aria-live");
  });

  it("is no image, no progress bar and no status to a screen reader", () => {
    render(
      <p>
        <Spinner />
        Đang gửi…
      </p>,
    );

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it.each([
    [{}, spinnerRecipe()],
    [{ size: "sm" } as const, spinnerRecipe({ size: "sm" })],
    [{ size: "md" } as const, spinnerRecipe({ size: "md" })],
    [{ size: "lg" } as const, spinnerRecipe({ size: "lg" })],
    [
      { className: "ms-2", size: "lg" } as const,
      spinnerRecipe({ className: "ms-2", size: "lg" }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (props: Parameters<typeof spinnerRecipe>[0], classes: string) => {
      render(
        <p>
          <Spinner className={props?.className} size={props?.size} />
          Đang kiểm tra…
        </p>,
      );

      expect(spinnerBefore("Đang kiểm tra…")).toHaveAttribute("class", classes);
    },
  );

  it("draws its lines in the color of the text around it, with no fill", () => {
    render(
      <p>
        <Spinner />
        Đang tải lại…
      </p>,
    );

    const spinner = spinnerBefore("Đang tải lại…");

    expect(spinner).toHaveAttribute("stroke", "currentColor");
    expect(spinner).toHaveAttribute("fill", "none");
    expect(spinner).toHaveAttribute("viewBox", "0 0 16 16");
  });

  it("draws a ring at 25%, and a quarter of it over that at full strength", () => {
    render(
      <p>
        <Spinner />
        Đang xuất tệp…
      </p>,
    );

    const spinner = spinnerBefore("Đang xuất tệp…");

    expect(spinner?.children).toHaveLength(2);
    expect(spinner?.querySelector("circle")).toHaveAttribute("opacity", "0.25");
    expect(spinner?.querySelector("path")).toHaveAttribute(
      "d",
      "M8 2a6 6 0 0 1 6 6",
    );
    expect(spinner?.querySelector("path")).not.toHaveAttribute("opacity");
  });

  it("hands the app's ref the svg, which wears the app's id", () => {
    const ring = createRef<SVGSVGElement>();
    render(
      <p>
        <Spinner id="dong-bo" ref={ring} />
        Đang đồng bộ…
      </p>,
    );

    expect(ring.current).toBe(spinnerBefore("Đang đồng bộ…"));
    expect(ring.current).toHaveAttribute("id", "dong-bo");
  });

  it("has no id when the app gives none", () => {
    render(
      <p>
        <Spinner />
        Đang đồng bộ…
      </p>,
    );

    expect(spinnerBefore("Đang đồng bộ…")).not.toHaveAttribute("id");
  });

  it("wears the app's data attributes, and no other attribute of the app", () => {
    render(
      <p>
        <Spinner aria-label="Đang gửi" data-row={2} data-testid="vòng" />
        Đang gửi lại…
      </p>,
    );

    const spinner = spinnerBefore("Đang gửi lại…");

    expect(spinner).toHaveAttribute("data-testid", "vòng");
    expect(spinner).toHaveAttribute("data-row", "2");
    expect(spinner).not.toHaveAttribute("aria-label");
  });

  it("takes no focus: Tab passes it by", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <>
        <p>
          <Spinner />
          Đang xóa…
        </p>
        <button type="button">Hủy</button>
      </>,
    );

    await user.tab();

    expect(spinnerBefore("Đang xóa…")).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("button", { name: "Hủy" })).toHaveFocus();
  });
});
