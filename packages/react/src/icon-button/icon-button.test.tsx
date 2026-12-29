import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { IconButton, iconButtonRecipe } from "./icon-button.entry.ts";
import { Menu, MenuItem } from "#src/menu/menu.entry.ts";
import { kbdRecipe } from "#src/kbd/kbd.entry.ts";

// Where the tooltip stands and how the button looks are tested in a
// browser (`apps/site/browser/icon-button.test.ts`): jsdom lays nothing
// out.

/** The icon of these tests: a shape that names nothing. */
function icon(): ReactNode {
  return <svg aria-hidden="true" />;
}

/** The tooltip that shows the name, or nothing while none is in the page. */
function tooltip(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[role='tooltip']");
}

/** Lets `ms` pass on the faked clock, with what React draws in that time. */
async function pass(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe(IconButton, () => {
  it("is a button named by its label, which submits nothing unless told to", () => {
    render(<IconButton label="Tải xuống">{icon()}</IconButton>);

    const element = screen.getByRole("button", { name: "Tải xuống" });

    expect(element).toHaveAttribute("type", "button");
    expect(element).toHaveAttribute("aria-label", "Tải xuống");
    expect(element).toBeEnabled();
    expect(element).not.toHaveAttribute("aria-disabled");
    expect(element).toHaveAccessibleDescription("");
  });

  it.each([
    [{}, iconButtonRecipe()],
    [{ variant: "primary" } as const, iconButtonRecipe({ variant: "primary" })],
    [
      { variant: "secondary" } as const,
      iconButtonRecipe({ variant: "secondary" }),
    ],
    [{ variant: "outline" } as const, iconButtonRecipe({ variant: "outline" })],
    [
      { variant: "destructive" } as const,
      iconButtonRecipe({ variant: "destructive" }),
    ],
    [{ variant: "active" } as const, iconButtonRecipe({ variant: "active" })],
    [{ variant: "success" } as const, iconButtonRecipe({ variant: "success" })],
    [{ variant: "warning" } as const, iconButtonRecipe({ variant: "warning" })],
    [{ size: "xs" } as const, iconButtonRecipe({ size: "xs" })],
    [{ size: "sm" } as const, iconButtonRecipe({ size: "sm" })],
    [{ size: "lg" } as const, iconButtonRecipe({ size: "lg" })],
    [
      { className: "ms-auto", size: "lg", variant: "primary" } as const,
      iconButtonRecipe({
        className: "ms-auto",
        size: "lg",
        variant: "primary",
      }),
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (props: Parameters<typeof iconButtonRecipe>[0], classes: string) => {
      render(
        <IconButton
          className={props?.className}
          label="Ấn để gỡ lỗi"
          size={props?.size}
          variant={props?.variant}
        >
          {icon()}
        </IconButton>,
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
    render(
      <IconButton label="Gửi" onClick={onClick}>
        {icon()}
      </IconButton>,
    );

    await user.click(screen.getByRole("button", { name: "Gửi" }));

    expect(onClick).toHaveBeenCalledOnce();

    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledTimes(2);

    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("passes on what a button takes, and gives its element to a ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton
        form="settings"
        id="tai-xuong"
        label="Tải xuống"
        name="action"
        ref={ref}
        value="download"
      >
        {icon()}
      </IconButton>,
    );

    const element = screen.getByRole("button", { name: "Tải xuống" });

    expect(element).toHaveAttribute("form", "settings");
    expect(element).toHaveAttribute("id", "tai-xuong");
    expect(element).toHaveAttribute("name", "action");
    expect(element).toHaveAttribute("value", "download");
    expect(ref.current).toBe(element);
  });

  it("writes the app's data attributes on its button", () => {
    render(
      <IconButton data-testid="tai" label="Tải xuống">
        {icon()}
      </IconButton>,
    );

    expect(screen.getByRole("button", { name: "Tải xuống" })).toHaveAttribute(
      "data-testid",
      "tai",
    );
  });

  describe("its name, in a tooltip", () => {
    it("shows at once when the keyboard moves to it, for the eye alone: a screen reader reads the name once", async () => {
      expect.assertions(5);

      vi.useFakeTimers();
      const user = setupUser();
      render(<IconButton label="Tải xuống">{icon()}</IconButton>);
      const element = screen.getByRole("button", { name: "Tải xuống" });

      expect(tooltip()).not.toBeInTheDocument();

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveTextContent(/^Tải xuống$/u);
      expect(tooltip()).toHaveAttribute("aria-hidden", "true");
      expect(element).toHaveAttribute("aria-describedby", "");
      expect(element).toHaveFocus();
    });

    it("shows the keys of its shortcut after the name, which stays the name alone", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <IconButton label="Tải xuống" shortcut={["Ctrl", "S"]}>
          {icon()}
        </IconButton>,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveTextContent(/^Tải xuốngCtrlS$/u);
      expect(screen.getByText("Ctrl")).toHaveClass(kbdRecipe());
      expect(screen.getByRole("button")).toHaveAccessibleName("Tải xuống");
    });

    it("shows once the pointer has rested on it for 400 ms, and not before", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      render(<IconButton label="Tải xuống">{icon()}</IconButton>);

      await user.hover(screen.getByRole("button", { name: "Tải xuống" }));
      await pass(350);

      expect(tooltip()).not.toBeInTheDocument();

      await pass(100);

      expect(tooltip()).toBeInTheDocument();
    });

    it("leaves what the app says describes the button, while the tooltip shows too", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <>
          <IconButton aria-describedby="hint" label="Tải xuống">
            {icon()}
          </IconButton>
          <p id="hint">Tệp nặng 12 MB</p>
        </>,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Tải xuống" }),
      ).toHaveAccessibleDescription("Tệp nặng 12 MB");
    });

    it("says the name it has now, when the app changes it", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      const { rerender } = render(
        <IconButton label="Tải xuống">{icon()}</IconButton>,
      );
      await user.tab();
      await pass(50);

      rerender(
        <IconButton busy label="Đang tải xuống…">
          {icon()}
        </IconButton>,
      );

      expect(tooltip()).toHaveTextContent(/^Đang tải xuống…$/u);
      expect(
        screen.getByRole("button", { name: "Đang tải xuống…" }),
      ).toHaveFocus();
    });

    it("is hidden by Escape, and leaves the page", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      const { baseElement } = render(
        <IconButton label="Tải xuống">{icon()}</IconButton>,
      );
      await user.tab();
      await pass(50);

      await user.keyboard("{Escape}");
      await pass(200);

      expect(tooltip()).not.toBeInTheDocument();
      expect(baseElement.children).toHaveLength(1);
    });
  });

  describe("while busy", () => {
    it("reads as disabled, and keeps the focus it has", async () => {
      expect.assertions(4);

      const user = setupUser();
      const { rerender } = render(
        <IconButton label="Đang lưu…">{icon()}</IconButton>,
      );
      await user.tab();
      const element = screen.getByRole("button", { name: "Đang lưu…" });

      expect(element).toHaveFocus();

      rerender(
        <IconButton busy label="Đang lưu…">
          {icon()}
        </IconButton>,
      );

      expect(element).toHaveAttribute("aria-disabled", "true");
      expect(element).toBeEnabled();
      expect(element).toHaveFocus();
    });

    it("ignores a click, Enter and Space", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onClick = vi.fn<() => void>();
      render(
        <IconButton busy label="Đang lưu…" onClick={onClick}>
          {icon()}
        </IconButton>,
      );

      await user.click(screen.getByRole("button", { name: "Đang lưu…" }));
      await user.keyboard("{Enter}");
      await user.keyboard(" ");

      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("when disabled", () => {
    it("takes no press and no focus", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onClick = vi.fn<() => void>();
      render(
        <IconButton disabled label="Tiếp tục" onClick={onClick}>
          {icon()}
        </IconButton>,
      );
      const element = screen.getByRole("button", { name: "Tiếp tục" });

      await user.click(element);
      await user.tab();

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("as the button of a menu", () => {
    it("opens the menu, which its label names, and keeps what the menu makes it say", async () => {
      expect.assertions(4);

      const user = setupUser();
      render(
        <Menu trigger={<IconButton label="Tùy chọn khác">{icon()}</IconButton>}>
          <MenuItem onSelect={vi.fn<() => void>()}>Đổi tên</MenuItem>
        </Menu>,
      );
      const element = screen.getByRole("button", { name: "Tùy chọn khác" });

      expect(element).toHaveAttribute("aria-haspopup", "menu");
      expect(element).toHaveAttribute("aria-expanded", "false");

      await user.click(element);
      const menu = await screen.findByRole("menu", { name: "Tùy chọn khác" });

      expect(element).toHaveAttribute("aria-expanded", "true");
      expect(element).toHaveAttribute("aria-controls", menu.id);
    });
  });
});
