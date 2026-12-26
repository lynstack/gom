import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { createRef } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Dialog, DialogBody } from "#src/dialog/dialog.entry.ts";
import { Tooltip, tooltipRecipe } from "./tooltip.entry.ts";
import { Button } from "#src/button/button.entry.ts";
import type { TooltipProps } from "./tooltip.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Where the box stands, its arrow, and how it looks are tested in a
// browser (`apps/site/browser/tooltip.test.ts`): jsdom lays nothing out.

/** A button with a tooltip, and a second button to move the focus and the pointer to. */
function described(id?: string): ReactNode {
  return (
    <>
      <Tooltip content="Ai có đường dẫn đều đọc được">
        <Button id={id}>Xuất bản</Button>
      </Tooltip>
      <Button>Lưu nháp</Button>
    </>
  );
}

/** Two buttons, each with a tooltip, for the pointer to move from one to the other. */
function bothDescribed(): ReactNode {
  return (
    <>
      <Tooltip content="Ai có đường dẫn đều đọc được">
        <Button>Xuất bản</Button>
      </Tooltip>
      <Tooltip content="Chỉ mình bạn thấy bản nháp">
        <Button>Lưu nháp</Button>
      </Tooltip>
    </>
  );
}

/** A dialog that is open, with the two buttons and the tooltip in it. */
function asked(onOpenChange: (open: boolean) => void): ReactNode {
  return (
    <Dialog
      closeLabel="Đóng"
      onOpenChange={onOpenChange}
      open
      title="Xuất bản bài viết"
    >
      <DialogBody>{described()}</DialogBody>
    </Dialog>
  );
}

/** The control that the tooltip describes. */
function control(): HTMLElement {
  return screen.getByRole("button", { name: "Xuất bản" });
}

/** The tooltip, or nothing while none is in the page. */
function tooltip(): HTMLElement | null {
  return screen.queryByRole("tooltip");
}

/** Lets `ms` pass on the faked clock, with what React draws in that time. */
async function pass(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe(Tooltip, () => {
  it("hidden, leaves its control as it is, and puts nothing in the page", () => {
    const { baseElement } = render(described());

    expect(tooltip()).not.toBeInTheDocument();
    expect(control()).not.toHaveAttribute("aria-describedby");
    expect(control()).toHaveAttribute("type", "button");
    expect(baseElement).toHaveTextContent(/^Xuất bảnLưu nháp$/u);
  });

  it("shows at once when the keyboard moves to its control, which it describes, and the focus stays on the control", async () => {
    expect.assertions(4);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());

    await user.tab();
    await pass(50);

    expect(tooltip()).toHaveTextContent(/^Ai có đường dẫn đều đọc được$/u);
    expect(control()).toHaveAttribute("aria-describedby", tooltip()?.id);
    expect(control()).toHaveFocus();
    expect(tooltip()).not.toHaveAttribute("aria-hidden");
  });

  it("shows once the pointer has rested on its control for 400 ms, and not before", async () => {
    expect.assertions(2);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());

    await user.hover(control());
    await pass(350);

    expect(tooltip()).not.toBeInTheDocument();

    await pass(100);

    expect(tooltip()).toBeInTheDocument();
  });

  it("shows nothing under a finger", async () => {
    expect.assertions(1);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());

    await user.pointer({ keys: "[TouchA]", target: control() });
    await pass(1000);

    expect(tooltip()).not.toBeInTheDocument();
  });

  it("wears the classes of its recipe, at the end of the page", async () => {
    expect.assertions(5);

    vi.useFakeTimers();
    const user = setupUser();
    const { baseElement, container } = render(described());
    const classNames = tooltipRecipe();

    await user.tab();
    await pass(50);
    const box = screen.getByRole("tooltip");

    expect(box.className).toBe(classNames.content);
    expect(box.parentElement?.className).toBe(classNames.positioner);
    expect(box.parentElement?.parentElement).toBe(baseElement);
    expect(container).not.toContainElement(box);

    expect(unnamedParts(classNames)).toStrictEqual([]);
  });

  it("is hidden by Escape, leaves the page, and the focus stays on its control", async () => {
    expect.assertions(4);

    vi.useFakeTimers();
    const user = setupUser();
    const { baseElement } = render(described());
    await user.tab();
    await pass(50);

    await user.keyboard("{Escape}");
    await pass(200);

    expect(tooltip()).not.toBeInTheDocument();
    expect(baseElement).toHaveTextContent(/^Xuất bảnLưu nháp$/u);
    expect(control()).toHaveFocus();
    expect(control()).not.toHaveAttribute("aria-describedby");
  });

  it("is hidden when the focus leaves its control", async () => {
    expect.assertions(1);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());
    await user.tab();
    await pass(50);

    await user.tab();
    await pass(200);

    expect(tooltip()).not.toBeInTheDocument();
  });

  it("is hidden by a press on its control", async () => {
    expect.assertions(1);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());
    await user.hover(control());
    await pass(450);

    await user.click(control());
    await pass(200);

    expect(tooltip()).not.toBeInTheDocument();
  });

  it("stays for 150 ms after the pointer has left its control, then leaves the page", async () => {
    expect.assertions(2);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());
    await user.hover(control());
    await pass(450);

    await user.unhover(control());
    await pass(100);

    expect(tooltip()).toBeInTheDocument();

    await pass(100);

    expect(tooltip()).not.toBeInTheDocument();
  });

  it("stays while the pointer is on the box itself, and leaves once the pointer has left it", async () => {
    expect.assertions(2);

    vi.useFakeTimers();
    const user = setupUser();
    render(described());
    await user.hover(control());
    await pass(450);

    await user.hover(screen.getByRole("tooltip"));
    await pass(1000);

    expect(tooltip()).toBeInTheDocument();

    await user.unhover(screen.getByRole("tooltip"));
    await pass(200);

    expect(tooltip()).not.toBeInTheDocument();
  });

  it("leaves its control the id it has of its own, and stays when the page scrolls, as the focus scrolls it to bring a control into sight", async () => {
    expect.assertions(3);

    vi.useFakeTimers();
    const user = setupUser();
    render(described("xuat-ban"));
    await user.tab();
    await pass(50);

    expect(control()).toHaveAttribute("id", "xuat-ban");
    expect(tooltip()).toBeInTheDocument();

    fireEvent.scroll(globalThis.window);
    await pass(200);

    expect(tooltip()).toBeInTheDocument();
  });

  describe("on a side of its control", () => {
    it.each([
      [undefined, "top"],
      ["top", "top"],
      ["bottom", "bottom"],
      ["start", "left"],
      ["end", "right"],
    ] as const)(
      "with side %s, stands on the %s",
      async (side: TooltipProps["side"], placed: string) => {
        expect.assertions(1);

        vi.useFakeTimers();
        const user = setupUser();
        render(
          <Tooltip content="Ai có đường dẫn đều đọc được" side={side}>
            <Button>Xuất bản</Button>
          </Tooltip>,
        );

        await user.tab();
        await pass(50);

        expect(tooltip()).toHaveAttribute("data-placement", placed);
      },
    );

    it.each([
      ["start", "right"],
      ["end", "left"],
      ["top", "top"],
    ] as const)(
      "where the text runs from right to left, with side %s, stands on the %s",
      async (side: TooltipProps["side"], placed: string) => {
        expect.assertions(1);

        vi.useFakeTimers();
        const user = setupUser();
        render(
          <div style={{ direction: "rtl" }}>
            <Tooltip content="Ai có đường dẫn đều đọc được" side={side}>
              <Button>Xuất bản</Button>
            </Tooltip>
          </div>,
        );

        await user.tab();
        await pass(50);

        expect(tooltip()).toHaveAttribute("data-placement", placed);
      },
    );

    it("reads the way of the text again each time it shows, for the next time", async () => {
      expect.assertions(2);

      vi.useFakeTimers();
      const user = setupUser();
      const { container } = render(
        <Tooltip content="Ai có đường dẫn đều đọc được" side="end">
          <Button>Xuất bản</Button>
        </Tooltip>,
      );
      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveAttribute("data-placement", "right");

      container.style.direction = "rtl";
      await user.keyboard("{Escape}");
      await pass(200);
      await user.tab({ shift: true });
      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveAttribute("data-placement", "left");
    });

    it("reads no way of the text for a side that the text does not turn: its control is drawn as often as where the text runs from the left", () => {
      const drawn = { ltr: 0, rtl: 0 };
      /** A control that counts how often it is drawn, where the text runs as `way` says. */
      function Counted(props: { readonly way: "ltr" | "rtl" }): ReactNode {
        const { way, ...written } = props;
        drawn[way] += 1;
        return <button {...written} type="button" />;
      }

      for (const way of ["ltr", "rtl"] as const) {
        render(
          <div style={{ direction: way }}>
            <Tooltip content="Ai có đường dẫn đều đọc được" side="bottom">
              <Counted way={way} />
            </Tooltip>
          </div>,
        );
      }

      expect(drawn.rtl).toBe(drawn.ltr);
      expect(drawn.ltr).toBeGreaterThan(0);
    });
  });

  describe("what the app gives its box", () => {
    it("hands its ref the box while it shows, and nothing while it is hidden", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      const ref = createRef<HTMLDivElement>();
      render(
        <Tooltip content="Ai có đường dẫn đều đọc được" ref={ref}>
          <Button>Xuất bản</Button>
        </Tooltip>,
      );

      expect(ref.current).toBeNull();

      await user.tab();
      await pass(50);

      expect(ref.current).toBe(tooltip());

      await user.keyboard("{Escape}");
      await pass(200);

      expect(ref.current).toBeNull();
    });

    it("leaves the control its own ref", () => {
      const ref = createRef<HTMLButtonElement>();
      render(
        <Tooltip content="Ai có đường dẫn đều đọc được">
          <Button ref={ref}>Xuất bản</Button>
        </Tooltip>,
      );

      expect(ref.current).toBe(control());
    });

    it("writes its id on the box, which the control is then described by", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <Tooltip content="Ai có đường dẫn đều đọc được" id="ghi-chu">
          <Button id="xuat-ban">Xuất bản</Button>
        </Tooltip>,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveAttribute("id", "ghi-chu");
      expect(control()).toHaveAttribute("aria-describedby", "ghi-chu");
      expect(control()).toHaveAccessibleDescription(
        "Ai có đường dẫn đều đọc được",
      );
    });

    it("writes its data attributes on the box, under the box's own", async () => {
      expect.assertions(4);

      vi.useFakeTimers();
      const user = setupUser();
      render(
        <Tooltip
          content="Ai có đường dẫn đều đọc được"
          data-part="của-app"
          data-state="của-app"
          data-testid="ghi-chu"
        >
          <Button data-testid="xuat-ban">Xuất bản</Button>
        </Tooltip>,
      );

      await user.tab();
      await pass(50);

      expect(tooltip()).toHaveAttribute("data-testid", "ghi-chu");
      expect(tooltip()).toHaveAttribute("data-part", "content");
      expect(tooltip()).toHaveAttribute("data-state", "open");
      expect(control()).toHaveAttribute("data-testid", "xuat-ban");
    });
  });

  describe("in a dialog", () => {
    it("is hidden by Escape, which leaves the dialog open: the next Escape closes it", async () => {
      expect.assertions(4);

      vi.useFakeTimers();
      const user = setupUser();
      const onOpenChange = vi.fn<(open: boolean) => void>();
      render(asked(onOpenChange));
      // By the pointer: with no layout, jsdom finds nothing in a dialog
      // that can take the focus. A browser test moves to it by Tab.
      await user.hover(control());
      await pass(450);

      expect(tooltip()).toBeInTheDocument();

      await user.keyboard("{Escape}");
      await pass(200);

      expect(tooltip()).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();

      await user.keyboard("{Escape}");
      await pass(200);

      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    });

    it("that the pointer moved to from another takes Escape too, once the other has left the page", async () => {
      expect.assertions(3);

      vi.useFakeTimers();
      const user = setupUser();
      const onOpenChange = vi.fn<(open: boolean) => void>();
      render(
        <Dialog
          closeLabel="Đóng"
          onOpenChange={onOpenChange}
          open
          title="Xuất bản bài viết"
        >
          {bothDescribed()}
        </Dialog>,
      );
      await user.hover(control());
      await pass(450);
      await user.hover(screen.getByRole("button", { name: "Lưu nháp" }));
      await pass(450);

      expect(tooltip()).toHaveTextContent(/^Chỉ mình bạn thấy bản nháp$/u);

      await user.keyboard("{Escape}");
      await pass(200);

      expect(tooltip()).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });
});
