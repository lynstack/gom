import { Kbd, KbdGroup, kbdGroupRecipe, kbdRecipe } from "./kbd.entry.ts";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";

describe(Kbd, () => {
  it("is a kbd that shows its key in the classes of its recipe, and takes no focus", () => {
    render(<Kbd className="ms-2">Ctrl</Kbd>);

    const element = screen.getByText("Ctrl");

    expect(element.tagName).toBe("KBD");
    expect(element.className).toBe(kbdRecipe({ className: "ms-2" }));
    expect(element).not.toHaveAttribute("tabindex");
  });

  it("takes an id, a ref and the app's data attributes", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Kbd data-testid="phím" id="phim" ref={ref}>
        K
      </Kbd>,
    );

    expect(ref.current).toBe(screen.getByTestId("phím"));
    expect(ref.current).toHaveAttribute("id", "phim");
  });
});

describe(KbdGroup, () => {
  it("holds its keys in their order, in the classes of its recipe, with what the app gives it", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <KbdGroup className="ms-2" data-testid="nhóm" id="nhom" ref={ref}>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );

    expect(ref.current).toBe(screen.getByTestId("nhóm"));
    expect(ref.current).toHaveAttribute("id", "nhom");
    expect(ref.current).toHaveTextContent(/^CtrlK$/u);
    expect(ref.current?.className).toBe(kbdGroupRecipe({ className: "ms-2" }));
  });
});
