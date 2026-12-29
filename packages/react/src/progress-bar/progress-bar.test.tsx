import { ProgressBar, progressBarRecipe } from "./progress-bar.tsx";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

/** What a screen reader meets: the browser's own progress. */
function progress(): HTMLElement {
  return screen.getByRole("progressbar", { name: "Tải báo cáo" });
}

/** The bar that the eye sees, which holds it. */
function bar(): HTMLElement | null {
  return progress().parentElement;
}

describe(ProgressBar, () => {
  it("is a progress bar from 0 to 100, named by its label, which is not shown", () => {
    const { container } = render(
      <ProgressBar label="Tải báo cáo" value={62} />,
    );

    expect(progress().tagName).toBe("PROGRESS");
    expect(progress()).toHaveAttribute("max", "100");
    expect(progress()).toHaveAttribute("value", "62");
    expect(container).toHaveTextContent("");
  });

  it.each([
    [0, "0", "-100%"],
    [62, "62", "-38%"],
    [33.4, "33", "-66.6%"],
    [100, "100", "0%"],
    [-5, "0", "-100%"],
    [140, "100", "0%"],
    [Number.NaN, "0", "-100%"],
    [Number.POSITIVE_INFINITY, "100", "0%"],
  ])(
    "of %d says %s, and stands its fill at %s",
    (value: number, said: string, moved: string) => {
      render(<ProgressBar label="Tải báo cáo" value={value} />);

      expect(progress()).toHaveAttribute("value", said);
      expect(bar()?.firstElementChild).toHaveStyle({ translate: moved });
    },
  );

  it("wears the classes of its variant on each part, with the app's on the bar", () => {
    render(
      <ProgressBar
        className="w-40"
        label="Tải báo cáo"
        value={35}
        variant="neutral"
      />,
    );
    const classes = progressBarRecipe({
      classNames: { root: "w-40" },
      variant: "neutral",
    });

    expect(bar()?.className).toBe(classes.root);
    expect(bar()?.firstElementChild?.className).toBe(classes.range);
    expect(
      unnamedParts(progressBarRecipe({ variant: "neutral" })),
    ).toStrictEqual([]);
  });

  it("gives its bar to a ref, with an id and an attribute of the app's own", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ProgressBar
        data-testid="tai"
        id="tai"
        label="Tải báo cáo"
        ref={ref}
        value={35}
      />,
    );

    expect(ref.current).toBe(bar());
    expect(bar()).toHaveAttribute("id", "tai");
    expect(bar()).toHaveAttribute("data-testid", "tai");
  });
});
