import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Card, cardRecipe } from "./card.tsx";

describe(Card, () => {
  it("is a div that shows what it holds, with no role of its own", () => {
    render(<Card>Ghi chú cuộc họp</Card>);

    const element = screen.getByText("Ghi chú cuộc họp");

    expect(element.tagName).toBe("DIV");
    expect(element).not.toHaveAttribute("role");
    expect(element).not.toHaveAttribute("aria-live");
  });

  it.each([
    [{}, cardRecipe()],
    [{ padding: "md" } as const, cardRecipe({ padding: "md" })],
    [{ padding: "sm" } as const, cardRecipe({ padding: "sm" })],
    [{ padding: "none" } as const, cardRecipe({ padding: "none" })],
    [{ variant: "plain" } as const, cardRecipe({ variant: "plain" })],
    [{ variant: "field" } as const, cardRecipe({ variant: "field" })],
    [
      { className: "grid gap-3", padding: "sm", variant: "field" } as const,
      cardRecipe({ className: "grid gap-3", padding: "sm", variant: "field" }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (props: Parameters<typeof cardRecipe>[0], classes: string) => {
      render(
        <Card
          className={props?.className}
          padding={props?.padding}
          variant={props?.variant}
        >
          Ấn để gỡ lỗi
        </Card>,
      );

      expect(screen.getByText("Ấn để gỡ lỗi").className).toBe(classes);
    },
  );

  it("takes no focus: Tab goes to the control it holds", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <Card data-testid="card">
        <button type="button">Mở</button>
      </Card>,
    );

    await user.tab();

    expect(screen.getByTestId("card")).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("button", { name: "Mở" })).toHaveFocus();
  });

  it("as a field, holds the app's own text field, and gives it no name", () => {
    render(
      <Card data-testid="card" variant="field">
        <textarea aria-label="Ghi chú mới" />
      </Card>,
    );

    const field = screen.getByRole("textbox", { name: "Ghi chú mới" });

    expect(field.parentElement).toBe(screen.getByTestId("card"));
    expect(screen.getByTestId("card")).not.toHaveAttribute("aria-label");
    expect(screen.getByTestId("card")).not.toHaveAttribute("aria-labelledby");
  });

  it("passes on what a div takes", () => {
    render(
      <Card aria-describedby="about" id="note" lang="vi" title="Ghi chú">
        Ghi chú cuộc họp
      </Card>,
    );

    const element = screen.getByText("Ghi chú cuộc họp");

    expect(element).toHaveAttribute("aria-describedby", "about");
    expect(element).toHaveAttribute("id", "note");
    expect(element).toHaveAttribute("lang", "vi");
    expect(element).toHaveAttribute("title", "Ghi chú");
  });

  it("gives its element to a ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref}>Đã lưu</Card>);

    expect(ref.current).toBe(screen.getByText("Đã lưu"));
  });
});
