import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { createElement } from "react";

import { Skeleton, skeletonRecipe } from "./skeleton.tsx";
import type {
  SkeletonBaseProps,
  SkeletonProps,
  SkeletonSizeProps,
} from "./skeleton.tsx";

/** An app's own component that takes the props of a Skeleton and hands them on whole. */
function Placeholder(props: SkeletonProps): ReactNode {
  return createElement(Skeleton, props);
}

/** What an app draws from the props of a Skeleton without the rule of its size: always a pill, of no size. */
function chip(props: SkeletonBaseProps): ReactNode {
  return <Skeleton className={props.className} id={props.id} shape="pill" />;
}

/** The skeleton in the part of the page that is loading. */
function skeleton(): Element | null {
  return screen.getByRole("region", { name: "Đang tải danh sách" })
    .firstElementChild;
}

/** `drawn` in a part of the page that says it is loading. */
function loading(drawn: ReactNode): ReactNode {
  return (
    <section aria-busy="true" aria-label="Đang tải danh sách">
      {drawn}
    </section>
  );
}

describe("the props of a Skeleton", () => {
  it("are handed on whole by a component that takes them", () => {
    render(loading(<Placeholder className="w-24" shape="box" size="sm" />));

    expect(skeleton()?.className).toBe(
      skeletonRecipe({ className: "w-24", shape: "box", size: "sm" }),
    );
  });

  it("are taken without the rule of its size by what sets the shape itself", () => {
    render(loading(chip({ className: "w-16", id: "nhan" })));

    expect(skeleton()).toHaveAttribute("id", "nhan");
    expect(skeleton()?.className).toBe(
      skeletonRecipe({ className: "w-16", shape: "pill" }),
    );
  });

  it("do not compile with a size on a line, in what hands them on or in the rule alone", () => {
    const sized = [
      // @ts-expect-error A line takes no size of a control.
      <Placeholder key="placeholder" shape="line" size="lg" />,
    ];
    // @ts-expect-error A line takes no size of a control.
    const rule: SkeletonSizeProps = { shape: "line", size: "sm" };

    expect([...sized, rule]).toHaveLength(2);
  });
});
