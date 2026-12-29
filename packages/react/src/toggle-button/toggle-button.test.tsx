import { act, render, screen } from "@testing-library/react";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { ToggleButton, toggleButtonRecipe } from "./toggle-button.entry.ts";
import type {
  ToggleButtonBaseProps,
  ToggleButtonLabelProps,
} from "./toggle-button.entry.ts";
import { Popover } from "#src/popover/popover.entry.ts";
import { Tooltip } from "#src/tooltip/tooltip.entry.ts";
import { kbdRecipe } from "#src/kbd/kbd.entry.ts";

// Where the tooltip stands and how the button looks are tested in a
// browser (`apps/site/browser/toggle-button.test.ts`): jsdom lays
// nothing out.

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

/**
 * The props of a component of an app that wraps a ToggleButton and sets
 * its size: built from the two halves, so that an icon alone still asks
 * for an icon.
 */
type FormatProps = Omit<ToggleButtonBaseProps, "size"> & ToggleButtonLabelProps;

/** What these tests hand `onPressedChange`. */
function heard(): ReturnType<typeof vi.fn<(pressed: boolean) => void>> {
  return vi.fn<(pressed: boolean) => void>();
}

describe(ToggleButton, () => {
  it("is a button named by its label, which says that it is off and submits nothing", () => {
    render(
      <ToggleButton
        label="Chữ đậm"
        onPressedChange={heard()}
        pressed={false}
      />,
    );

    const element = screen.getByRole("button", { name: "Chữ đậm" });

    expect(element).toHaveAttribute("type", "button");
    expect(element).toHaveAttribute("aria-pressed", "false");
    expect(element).toHaveTextContent(/^Chữ đậm$/u);
    expect(element).not.toHaveAttribute("aria-label");
    expect(element).not.toHaveAttribute("aria-disabled");
  });

  it("says that it is on, under the same name", () => {
    render(<ToggleButton label="Chữ đậm" onPressedChange={heard()} pressed />);

    expect(screen.getByRole("button", { name: "Chữ đậm" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("shows its icon before its label, which names it alone", () => {
    render(
      <ToggleButton
        icon={icon()}
        label="Chữ nghiêng"
        onPressedChange={heard()}
        pressed={false}
      />,
    );

    const element = screen.getByRole("button", { name: "Chữ nghiêng" });

    expect(element.firstElementChild?.tagName).toBe("svg");
    expect(element).toHaveTextContent(/^Chữ nghiêng$/u);
    expect(element).not.toHaveAttribute("aria-describedby");
    expect(tooltip()).not.toBeInTheDocument();
  });

  it.each([
    [{}, toggleButtonRecipe()],
    [{ size: "xs" } as const, toggleButtonRecipe({ size: "xs" })],
    [{ size: "sm" } as const, toggleButtonRecipe({ size: "sm" })],
    [
      { className: "ms-auto", size: "sm" } as const,
      toggleButtonRecipe({ className: "ms-auto", size: "sm" }),
    ],
  ])(
    "with %o and its word wears exactly the classes of its recipe",
    (props: Parameters<typeof toggleButtonRecipe>[0], classes: string) => {
      render(
        <ToggleButton
          className={props?.className}
          label="Ấn để gỡ lỗi"
          onPressedChange={heard()}
          pressed={false}
          size={props?.size}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Ấn để gỡ lỗi" }).className,
      ).toBe(classes);
    },
  );

  it.each([
    [{}, toggleButtonRecipe({ labelHidden: true })],
    [
      { size: "xs" } as const,
      toggleButtonRecipe({ labelHidden: true, size: "xs" }),
    ],
    [
      { className: "ms-auto", size: "sm" } as const,
      toggleButtonRecipe({
        className: "ms-auto",
        labelHidden: true,
        size: "sm",
      }),
    ],
  ])(
    "with %o and its icon alone wears exactly the classes of its recipe",
    (props: Parameters<typeof toggleButtonRecipe>[0], classes: string) => {
      render(
        <ToggleButton
          className={props?.className}
          icon={icon()}
          label="Ấn để gỡ lỗi"
          labelHidden
          onPressedChange={heard()}
          pressed
          size={props?.size}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Ấn để gỡ lỗi" }).className,
      ).toBe(classes);
    },
  );

  it("asks to be turned on by a click, by Enter and by Space, and shows nothing but what the app says", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onPressedChange = heard();
    render(
      <ToggleButton
        label="Chữ đậm"
        onPressedChange={onPressedChange}
        pressed={false}
      />,
    );
    const element = screen.getByRole("button", { name: "Chữ đậm" });

    await user.click(element);
    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(onPressedChange).toHaveBeenCalledTimes(3);
    expect(onPressedChange).toHaveBeenNthCalledWith(1, true);
    expect(onPressedChange).toHaveBeenNthCalledWith(3, true);
    expect(element).toHaveAttribute("aria-pressed", "false");
  });

  it("asks to be turned off when it is on", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onPressedChange = heard();
    render(
      <ToggleButton
        label="Chữ đậm"
        onPressedChange={onPressedChange}
        pressed
      />,
    );

    await user.click(screen.getByRole("button", { name: "Chữ đậm" }));

    expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("is pressed although the app keeps the focus where it was, by refusing what the pointer does first", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onPressedChange = heard();
    render(
      <>
        <textarea aria-label="Chú thích" />
        <ToggleButton
          label="Chữ đậm"
          onMouseDown={(event: { readonly preventDefault: () => void }) => {
            event.preventDefault();
          }}
          onPressedChange={onPressedChange}
          pressed={false}
        />
      </>,
    );
    const text = screen.getByRole("textbox", { name: "Chú thích" });
    await user.click(text);

    await user.click(screen.getByRole("button", { name: "Chữ đậm" }));

    expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(text).toHaveFocus();
  });

  it("passes on what a button takes, and gives its element to a ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <ToggleButton
          aria-describedby="hint"
          aria-keyshortcuts="Control+B"
          data-testid="dam"
          id="chu-dam"
          label="Chữ đậm"
          onPressedChange={heard()}
          pressed={false}
          ref={ref}
        />
        <p id="hint">Cho phần chữ đang chọn</p>
      </>,
    );

    const element = screen.getByRole("button", { name: "Chữ đậm" });

    expect(element).toHaveAttribute("aria-keyshortcuts", "Control+B");
    expect(element).toHaveAttribute("data-testid", "dam");
    expect(element).toHaveAttribute("id", "chu-dam");
    expect(element).toHaveAccessibleDescription("Cho phần chữ đang chọn");
    expect(ref.current).toBe(element);
  });

  describe("with its icon alone", () => {
    it("is named by its label, which it does not show", () => {
      render(
        <ToggleButton
          icon={icon()}
          label="Chữ đậm"
          labelHidden
          onPressedChange={heard()}
          pressed
        />,
      );

      const element = screen.getByRole("button", { name: "Chữ đậm" });

      expect(element).toHaveAttribute("aria-label", "Chữ đậm");
      expect(element).toHaveAttribute("aria-pressed", "true");
      expect(element).toHaveTextContent(/^$/u);
      expect(element).toHaveAccessibleDescription("");
    });

    it("shows its name in a tooltip at once when the keyboard moves to it, for the eye alone", async () => {
      expect.assertions(5);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <ToggleButton
          icon={icon()}
          label="Chữ đậm"
          labelHidden
          onPressedChange={heard()}
          pressed={false}
        />,
      );
      const element = screen.getByRole("button", { name: "Chữ đậm" });

      expect(tooltip()).not.toBeInTheDocument();

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveTextContent(/^Chữ đậm$/u);
      expect(tooltip()).toHaveAttribute("aria-hidden", "true");
      expect(element).toHaveAttribute("aria-describedby", "");
      expect(element).toHaveFocus();
    });

    it("shows its name once the pointer has rested on it for 400 ms, and not before", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <ToggleButton
          icon={icon()}
          label="Chữ đậm"
          labelHidden
          onPressedChange={heard()}
          pressed={false}
        />,
      );

      await user.hover(screen.getByRole("button", { name: "Chữ đậm" }));
      await pass(350);

      expect(tooltip()).not.toBeInTheDocument();

      await pass(100);

      expect(tooltip()).toBeInTheDocument();
    });

    it("shows the keys of its shortcut after the name, which stays the name alone", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <ToggleButton
          icon={icon()}
          label="Chữ đậm"
          labelHidden
          onPressedChange={vi.fn<(pressed: boolean) => void>()}
          pressed
          shortcut={["Ctrl", "B"]}
        />,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveTextContent(/^Chữ đậmCtrlB$/u);
      expect(screen.getByText("Ctrl")).toHaveClass(kbdRecipe());
      expect(screen.getByRole("button")).toHaveAccessibleName("Chữ đậm");
    });

    it("leaves what the app says describes it, while the tooltip shows too", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <>
          <ToggleButton
            aria-describedby="hint"
            icon={icon()}
            label="Chữ đậm"
            labelHidden
            onPressedChange={heard()}
            pressed={false}
          />
          <p id="hint">Cho phần chữ đang chọn</p>
        </>,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Chữ đậm" }),
      ).toHaveAccessibleDescription("Cho phần chữ đang chọn");
    });
  });

  describe("while busy", () => {
    it("reads as disabled, keeps the focus it has, and still says whether it is on", async () => {
      expect.assertions(5);

      const user = setupUser();
      const { rerender } = render(
        <ToggleButton label="Ghim" onPressedChange={heard()} pressed />,
      );
      await user.tab();
      const element = screen.getByRole("button", { name: "Ghim" });

      expect(element).toHaveFocus();

      rerender(
        <ToggleButton busy label="Ghim" onPressedChange={heard()} pressed />,
      );

      expect(element).toHaveAttribute("aria-disabled", "true");
      expect(element).toHaveAttribute("aria-pressed", "true");
      expect(element).toBeEnabled();
      expect(element).toHaveFocus();
    });

    it("ignores a click, Enter and Space", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onPressedChange = heard();
      render(
        <ToggleButton
          busy
          label="Ghim"
          onPressedChange={onPressedChange}
          pressed={false}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Ghim" }));
      await user.keyboard("{Enter}");
      await user.keyboard(" ");

      expect(onPressedChange).not.toHaveBeenCalled();
    });
  });

  describe("when disabled", () => {
    it("takes no press and no focus", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onPressedChange = heard();
      render(
        <ToggleButton
          disabled
          label="Ghim"
          onPressedChange={onPressedChange}
          pressed={false}
        />,
      );
      const element = screen.getByRole("button", { name: "Ghim" });

      await user.click(element);
      await user.tab();

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(onPressedChange).not.toHaveBeenCalled();
    });
  });

  describe("as the button of what floats", () => {
    it("opens a popover by a press, and still asks to be turned on", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onPressedChange = heard();
      render(
        <Popover
          trigger={
            <ToggleButton
              label="Bộ lọc"
              onPressedChange={onPressedChange}
              pressed={false}
            />
          }
        >
          Chỉ những giọng đã lưu
        </Popover>,
      );
      const element = screen.getByRole("button", { name: "Bộ lọc" });

      expect(element).toHaveAttribute("aria-expanded", "false");

      await user.click(element);

      await expect(screen.findByRole("dialog")).resolves.toHaveTextContent(
        "Chỉ những giọng đã lưu",
      );
      expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(true);
    });

    it("with its icon alone, opens a popover by a press too", async () => {
      expect.assertions(2);

      const user = setupUser();
      const onPressedChange = heard();
      render(
        <Popover
          trigger={
            <ToggleButton
              icon={icon()}
              label="Bộ lọc"
              labelHidden
              onPressedChange={onPressedChange}
              pressed
            />
          }
        >
          Chỉ những giọng đã lưu
        </Popover>,
      );

      await user.click(screen.getByRole("button", { name: "Bộ lọc" }));

      await expect(screen.findByRole("dialog")).resolves.toBeInTheDocument();
      expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(false);
    });

    it("busy, opens nothing and asks nothing", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      const onPressedChange = heard();
      render(
        <Popover
          trigger={
            <ToggleButton
              busy
              label="Bộ lọc"
              onPressedChange={onPressedChange}
              pressed={false}
            />
          }
        >
          Chỉ những giọng đã lưu
        </Popover>,
      );
      const element = screen.getByRole("button", { name: "Bộ lọc" });

      await user.click(element);
      await pass(500);

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(element).toHaveAttribute("aria-expanded", "false");
      expect(onPressedChange).not.toHaveBeenCalled();
    });

    it("hides the tooltip that describes it when Enter presses it", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      const onPressedChange = heard();
      render(
        <Tooltip content="Cho phần chữ đang chọn">
          <ToggleButton
            label="Chữ đậm"
            onPressedChange={onPressedChange}
            pressed={false}
          />
        </Tooltip>,
      );
      await user.tab();
      await pass(50);

      expect(tooltip()).toBeInTheDocument();

      await user.keyboard("{Enter}");
      await pass(200);

      expect(tooltip()).not.toBeInTheDocument();
      expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(true);
    });
  });

  describe("its props", () => {
    it("do not compile with its icon alone and no icon, in the button or in what wraps it", () => {
      const button = (
        // @ts-expect-error A button that hides its label has an icon.
        <ToggleButton
          label="Chữ đậm"
          labelHidden
          onPressedChange={heard()}
          pressed
        />
      );
      // @ts-expect-error A button that hides its label has an icon.
      const wrapped: FormatProps = {
        label: "Chữ đậm",
        labelHidden: true,
        onPressedChange: heard(),
        pressed: true,
      };

      expect(button.type).toBe(ToggleButton);
      expect(wrapped.label).toBe("Chữ đậm");
    });

    it("are built from the two halves by what wraps it, which sets one of them", () => {
      const wrapped: FormatProps = {
        icon: icon(),
        label: "Chữ đậm",
        labelHidden: true,
        onPressedChange: heard(),
        pressed: true,
      };

      render(createElement(ToggleButton, { ...wrapped, size: "sm" }));

      expect(screen.getByRole("button", { name: "Chữ đậm" }).className).toBe(
        toggleButtonRecipe({ labelHidden: true, size: "sm" }),
      );
    });

    it("leave out a press of the app's own, which is told by onPressedChange", () => {
      const pressed = (
        <ToggleButton
          label="Chữ đậm"
          // @ts-expect-error The app is told by onPressedChange.
          onClick={heard()}
          onPressedChange={heard()}
          pressed
        />
      );

      expect(pressed.props).toHaveProperty("label", "Chữ đậm");
    });
  });
});
