import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { SyntheticEvent } from "react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Button, buttonRecipe } from "./button.entry.ts";

/** A form that counts each time it is submitted, with a field and one button. */
function renderForm(
  submitButton: Readonly<{ busy?: boolean; type?: "submit" }>,
): () => void {
  const onSubmit = vi.fn<() => void>();
  render(
    <form
      onSubmit={(event: SyntheticEvent) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <input aria-label="Tên tệp" />
      <Button busy={submitButton.busy} type={submitButton.type}>
        Lưu thay đổi
      </Button>
    </form>,
  );
  return onSubmit;
}

describe(Button, () => {
  it("is a button named by its label, which submits nothing unless told to", () => {
    render(<Button>Lưu thay đổi</Button>);

    const element = screen.getByRole("button", { name: "Lưu thay đổi" });

    expect(element).toHaveAttribute("type", "button");
    expect(element).toBeEnabled();
    expect(element).not.toHaveAttribute("aria-disabled");
  });

  it.each([
    [{}, buttonRecipe()],
    [{ variant: "primary" } as const, buttonRecipe({ variant: "primary" })],
    [{ variant: "outline" } as const, buttonRecipe({ variant: "outline" })],
    [{ variant: "ghost" } as const, buttonRecipe({ variant: "ghost" })],
    [
      { variant: "destructive" } as const,
      buttonRecipe({ variant: "destructive" }),
    ],
    [
      { variant: "destructive-ghost" } as const,
      buttonRecipe({ variant: "destructive-ghost" }),
    ],
    [{ variant: "link" } as const, buttonRecipe({ variant: "link" })],
    [{ variant: "active" } as const, buttonRecipe({ variant: "active" })],
    [{ variant: "success" } as const, buttonRecipe({ variant: "success" })],
    [{ variant: "warning" } as const, buttonRecipe({ variant: "warning" })],
    [{ size: "xs" } as const, buttonRecipe({ size: "xs" })],
    [{ size: "sm" } as const, buttonRecipe({ size: "sm" })],
    [{ size: "lg" } as const, buttonRecipe({ size: "lg" })],
    [
      { className: "w-full", size: "lg", variant: "primary" } as const,
      buttonRecipe({ className: "w-full", size: "lg", variant: "primary" }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (props: Parameters<typeof buttonRecipe>[0], classes: string) => {
      render(
        <Button
          className={props?.className}
          size={props?.size}
          variant={props?.variant}
        >
          Ấn để gỡ lỗi
        </Button>,
      );

      expect(
        screen.getByRole("button", { name: "Ấn để gỡ lỗi" }).className,
      ).toBe(classes);
    },
  );

  it("is pressed by a click, by Enter and by Space", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onClick = vi.fn<() => void>();
    render(<Button onClick={onClick}>Gửi</Button>);

    await user.click(screen.getByRole("button", { name: "Gửi" }));

    expect(onClick).toHaveBeenCalledOnce();

    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledTimes(2);

    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("passes on what a button takes", () => {
    render(
      <Button
        aria-describedby="hint"
        form="settings"
        name="action"
        value="save"
      >
        Lưu
      </Button>,
    );

    const element = screen.getByRole("button", { name: "Lưu" });

    expect(element).toHaveAttribute("aria-describedby", "hint");
    expect(element).toHaveAttribute("form", "settings");
    expect(element).toHaveAttribute("name", "action");
    expect(element).toHaveAttribute("value", "save");
  });

  it("gives its element to a ref, and writes the app's id and data attributes on it", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button data-testid="luu" id="luu-thay-doi" ref={ref}>
        Lưu
      </Button>,
    );

    const element = screen.getByRole("button", { name: "Lưu" });

    expect(ref.current).toBe(element);
    expect(element).toHaveAttribute("id", "luu-thay-doi");
    expect(element).toHaveAttribute("data-testid", "luu");
  });

  describe("while busy", () => {
    it("reads as disabled, and keeps the focus it has", async () => {
      expect.assertions(4);

      const user = setupUser();
      const { rerender } = render(<Button>Đang lưu…</Button>);
      await user.tab();
      const element = screen.getByRole("button", { name: "Đang lưu…" });

      expect(element).toHaveFocus();

      rerender(<Button busy>Đang lưu…</Button>);

      expect(element).toHaveAttribute("aria-disabled", "true");
      expect(element).toBeEnabled();
      expect(element).toHaveFocus();
    });

    it("can still be reached by Tab", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(<Button busy>Đang lưu…</Button>);

      await user.tab();

      expect(screen.getByRole("button", { name: "Đang lưu…" })).toHaveFocus();
    });

    it("ignores a click, Enter and Space", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onClick = vi.fn<() => void>();
      render(
        <Button busy onClick={onClick}>
          Đang lưu…
        </Button>,
      );

      await user.click(screen.getByRole("button", { name: "Đang lưu…" }));
      await user.keyboard("{Enter}");
      await user.keyboard(" ");

      expect(onClick).not.toHaveBeenCalled();
    });

    it("submits nothing, pressed or by Enter in a field", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onSubmit = renderForm({ busy: true, type: "submit" });

      await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));
      await user.type(
        screen.getByRole("textbox", { name: "Tên tệp" }),
        "a{Enter}",
      );

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("in a form", () => {
    it("submits it when told to, pressed or by Enter in a field", async () => {
      expect.assertions(2);

      const user = setupUser();
      const onSubmit = renderForm({ type: "submit" });

      await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

      expect(onSubmit).toHaveBeenCalledOnce();

      await user.type(
        screen.getByRole("textbox", { name: "Tên tệp" }),
        "a{Enter}",
      );

      expect(onSubmit).toHaveBeenCalledTimes(2);
    });

    it("submits nothing when not told to", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onSubmit = renderForm({});

      await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when disabled", () => {
    it("takes no press and no focus", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onClick = vi.fn<() => void>();
      render(
        <Button disabled onClick={onClick}>
          Tiếp tục
        </Button>,
      );
      const element = screen.getByRole("button", { name: "Tiếp tục" });

      await user.click(element);
      await user.tab();

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  it("keeps an aria-disabled of the app's own while it is not busy", () => {
    render(<Button aria-disabled="true">Tiếp tục</Button>);

    expect(screen.getByRole("button", { name: "Tiếp tục" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });
});
