import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { createRef } from "react";

import { Skeleton, skeletonRecipe } from "./skeleton.tsx";

/** `drawn` in a part of the page that says it is loading. */
function loading(drawn: ReactNode): ReactNode {
  return (
    <section aria-busy="true" aria-label="Đang tải ghi chú">
      {drawn}
    </section>
  );
}

/** The skeleton in the part of the page that is loading. */
function skeleton(): Element | null {
  return screen.getByRole("region", { name: "Đang tải ghi chú" })
    .firstElementChild;
}

describe(Skeleton, () => {
  it("is an empty span, hidden from screen readers", () => {
    render(loading(<Skeleton />));

    expect(skeleton()?.tagName).toBe("SPAN");
    expect(skeleton()).toBeEmptyDOMElement();
    expect(skeleton()).toHaveAttribute("aria-hidden", "true");
  });

  it("has no role and no live region, and takes no focus", () => {
    render(loading(<Skeleton />));

    expect(skeleton()).not.toHaveAttribute("role");
    expect(skeleton()).not.toHaveAttribute("aria-live");
    expect(skeleton()).not.toHaveAttribute("tabindex");
  });

  it("is a line when no shape is chosen", () => {
    render(loading(<Skeleton />));

    expect(skeleton()?.className).toBe(skeletonRecipe({ shape: "line" }));
  });

  it.each([
    [
      <Skeleton className="w-2/3" key="line" />,
      skeletonRecipe({ className: "w-2/3" }),
    ],
    [
      <Skeleton className="h-24 w-40" key="box" shape="box" />,
      skeletonRecipe({ className: "h-24 w-40", shape: "box" }),
    ],
    [
      <Skeleton key="none" shape="box" size="none" />,
      skeletonRecipe({ shape: "box", size: "none" }),
    ],
    [
      <Skeleton key="sm" shape="box" size="sm" />,
      skeletonRecipe({ shape: "box", size: "sm" }),
    ],
    [
      <Skeleton key="md" shape="box" size="md" />,
      skeletonRecipe({ shape: "box", size: "md" }),
    ],
    [
      <Skeleton key="lg" shape="box" size="lg" />,
      skeletonRecipe({ shape: "box", size: "lg" }),
    ],
    [
      <Skeleton className="size-10" key="round" shape="pill" />,
      skeletonRecipe({ className: "size-10", shape: "pill" }),
    ],
    [
      <Skeleton className="w-20" key="pill" shape="pill" size="md" />,
      skeletonRecipe({ className: "w-20", shape: "pill", size: "md" }),
    ],
  ])(
    "drawn as %o wears exactly the classes of its recipe",
    (drawn: ReactNode, classes: string) => {
      render(loading(drawn));

      expect(skeleton()?.className).toBe(classes);
    },
  );

  it("hands the app's ref the span, which wears the app's id", () => {
    const line = createRef<HTMLSpanElement>();
    render(loading(<Skeleton id="tieu-de" ref={line} />));

    expect(line.current).toBe(skeleton());
    expect(line.current).toHaveAttribute("id", "tieu-de");
  });

  it("has no id when the app gives none", () => {
    render(loading(<Skeleton />));

    expect(skeleton()).not.toHaveAttribute("id");
  });

  it("wears the app's data attributes, and no other attribute of the app", () => {
    render(
      loading(
        <Skeleton aria-label="Đang tải" data-row={2} data-testid="dòng" />,
      ),
    );

    expect(skeleton()).toHaveAttribute("data-testid", "dòng");
    expect(skeleton()).toHaveAttribute("data-row", "2");
    expect(skeleton()).not.toHaveAttribute("aria-label");
  });

  it("gives its recipe what draws it alone: an id and a data attribute add no class", () => {
    render(
      loading(<Skeleton data-testid="ô" id="anh" shape="box" size="md" />),
    );

    expect(skeleton()?.className).toBe(
      skeletonRecipe({ shape: "box", size: "md" }),
    );
  });

  it("refuses a size on a line, which has the height of its text", () => {
    render(
      loading(
        // @ts-expect-error A line takes no size of a control.
        <Skeleton size="md" />,
      ),
    );

    expect(skeleton()).toBeInTheDocument();
  });
});
