import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Badge, badgeRecipe } from "./badge.tsx";

describe(Badge, () => {
  it("is a span that shows its word, with no role of its own", () => {
    render(<Badge>Bản nháp</Badge>);

    const element = screen.getByText("Bản nháp");

    expect(element.tagName).toBe("SPAN");
    expect(element).not.toHaveAttribute("role");
    expect(element).not.toHaveAttribute("aria-live");
  });

  it.each([
    [{}, badgeRecipe()],
    [{ variant: "neutral" } as const, badgeRecipe({ variant: "neutral" })],
    [{ variant: "primary" } as const, badgeRecipe({ variant: "primary" })],
    [{ variant: "success" } as const, badgeRecipe({ variant: "success" })],
    [{ variant: "warning" } as const, badgeRecipe({ variant: "warning" })],
    [
      { variant: "destructive" } as const,
      badgeRecipe({ variant: "destructive" }),
    ],
    [
      { outlined: true, variant: "warning" } as const,
      badgeRecipe({ outlined: true, variant: "warning" }),
    ],
    [
      { className: "ms-2", variant: "success" } as const,
      badgeRecipe({ className: "ms-2", variant: "success" }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (props: Parameters<typeof badgeRecipe>[0], classes: string) => {
      render(
        <Badge
          className={props?.className}
          outlined={props?.outlined}
          variant={props?.variant}
        >
          Ấn để gỡ lỗi
        </Badge>,
      );

      expect(screen.getByText("Ấn để gỡ lỗi").className).toBe(classes);
    },
  );

  it("takes no focus: Tab passes it by", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(
      <>
        <Badge>Đã mã hóa</Badge>
        <button type="button">Mở</button>
      </>,
    );

    await user.tab();

    expect(screen.getByText("Đã mã hóa")).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("button", { name: "Mở" })).toHaveFocus();
  });

  it("holds the app's icon before the word, and the words of a count for a screen reader", () => {
    render(
      <Badge>
        <svg aria-hidden="true" data-icon="" />
        12<span className="sr-only"> tin nhắn mới</span>
      </Badge>,
    );

    const element = screen.getByText("12", { exact: false, selector: "span" });

    expect(element.firstElementChild?.tagName).toBe("svg");
    expect(element).toHaveTextContent("12 tin nhắn mới");
  });

  it("passes on what a span takes, the app's data attributes among it", () => {
    render(
      <Badge
        aria-hidden="true"
        data-testid="chưa-đọc"
        id="unread"
        lang="vi"
        title="Chưa đọc"
      >
        7
      </Badge>,
    );

    const element = screen.getByText("7");

    expect(element).toHaveAttribute("aria-hidden", "true");
    expect(element).toHaveAttribute("data-testid", "chưa-đọc");
    expect(element).toHaveAttribute("id", "unread");
    expect(element).toHaveAttribute("lang", "vi");
    expect(element).toHaveAttribute("title", "Chưa đọc");
  });

  it("gives its element to a ref", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Badge ref={ref}>Đã lưu</Badge>);

    expect(ref.current).toBe(screen.getByText("Đã lưu"));
  });
});
