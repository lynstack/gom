import { act, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import {
  Dialog,
  DialogBody,
  DialogFooter,
  dialogRecipe,
} from "./dialog.entry.ts";
import { IconButton } from "#src/icon-button/icon-button.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnOpenChange = (open: boolean) => void;

/** What every dialog of these tests asks. */
const BODY = (
  <DialogBody>
    <input aria-label="Tên giọng đọc" />
  </DialogBody>
);

/** What every dialog of these tests answers with. */
const FOOTER = (
  <DialogFooter>
    <button type="button">Lưu</button>
  </DialogFooter>
);

// What takes the focus when a dialog opens, and where Tab goes in it, are
// tested in a browser (`apps/site/browser/dialog.test.ts`): with no
// layout, jsdom finds nothing in a dialog that can take the focus.

/** A dialog that an app holds, with the button that opens it: it closes when a person closes it. */
function Held(props: {
  readonly children: ReactNode;
  readonly closeOnOutsideClick?: boolean;
  readonly id?: string;
  readonly onOpenChange?: OnOpenChange;
}): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
        }}
        type="button"
      >
        Đổi tên
      </button>
      <Dialog
        closeLabel="Đóng"
        closeOnOutsideClick={props.closeOnOutsideClick}
        description="Tên này hiện trong danh sách."
        id={props.id}
        onOpenChange={(next: boolean) => {
          setOpen(next);
          props.onOpenChange?.(next);
        }}
        open={open}
        title="Đổi tên giọng đọc"
      >
        {props.children}
      </Dialog>
    </>
  );
}

/** The button of `Held` that opens its dialog. */
function opener(): HTMLElement {
  return screen.getByRole("button", { name: "Đổi tên" });
}

/** The dialog of `Held`, once it is open. */
async function opened(): Promise<HTMLElement> {
  const dialog = await screen.findByRole("dialog", {
    name: "Đổi tên giọng đọc",
  });
  return dialog;
}

/**
 * Waits until `holds` is true: Ark UI moves the focus, and takes a dialog
 * out of the page, a frame after what asked for it.
 */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until the dialog has left the page. */
async function gone(): Promise<void> {
  await until(
    () => screen.queryByRole("dialog") === null,
    "the dialog has left the page",
  );
}

/**
 * Waits until Ark UI has set an open dialog up, which it does a frame
 * after the dialog is drawn: a test that ended before would leave that
 * work to land in the next one.
 */
async function settled(dialog: Element): Promise<void> {
  await until(
    () => dialog.getAttribute("style")?.includes("--layer-index") === true,
    "the dialog is set up",
  );
}

/**
 * Lets pass, on a clock that the test moves, the frames in which Ark UI
 * starts to listen for a press beside what is open, and those in which
 * it would have closed it on one.
 */
async function passed(): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(500);
  });
}

/** Waits until `element` has the focus. */
async function focused(element: Element): Promise<void> {
  await until(
    () => document.activeElement === element,
    "the element has the focus",
  );
}

describe(Dialog, () => {
  it("is not in the page while it is closed", () => {
    const { baseElement } = render(
      <Dialog
        closeLabel="Đóng"
        onOpenChange={vi.fn<OnOpenChange>()}
        open={false}
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(baseElement).toHaveTextContent("");
  });

  it("open, is a modal dialog named by its title and described by its description", async () => {
    expect.assertions(3);

    render(
      <Dialog
        closeLabel="Đóng"
        description="Tên này hiện trong danh sách."
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog", { name: "Đổi tên giọng đọc" });
    await settled(dialog);

    expect(dialog).toHaveAccessibleDescription("Tên này hiện trong danh sách.");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(
      screen.getByRole("heading", { level: 2, name: "Đổi tên giọng đọc" }),
    ).toBeVisible();
  });

  it("with no description is described by nothing", async () => {
    expect.assertions(2);

    render(
      <Dialog
        closeLabel="Đóng"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Xóa giọng đọc này?"
      >
        <DialogFooter>
          <button type="button">Xóa</button>
        </DialogFooter>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog", { name: "Xóa giọng đọc này?" });
    await until(
      () => !dialog.hasAttribute("aria-describedby"),
      "the dialog has found that it has no description",
    );

    expect(dialog).not.toHaveAttribute("aria-describedby");
    expect(dialog).toHaveAccessibleDescription("");
  });

  it("opens over a page that a screen reader no longer meets and that no longer scrolls", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      <Held>
        {BODY}
        {FOOTER}
      </Held>,
    );

    expect(screen.getByRole("button", { name: "Đổi tên" })).toBeVisible();

    await user.click(opener());
    await focused(await opened());

    expect(
      screen.queryByRole("button", { name: "Đổi tên" }),
    ).not.toBeInTheDocument();
    expect(document.body).toHaveStyle({ overflow: "hidden" });
  });

  it.each([
    ["its button", "button"],
    ["Escape", "escape"],
    ["a press beside it", "beside"],
  ] as const)(
    "closed by %s, tells the app once, leaves the page, and gives the focus back to what had it",
    async (_name: string, way: "beside" | "button" | "escape") => {
      expect.assertions(4);

      const user = setupUser();
      const onOpenChange = vi.fn<OnOpenChange>();
      render(
        <Held onOpenChange={onOpenChange}>
          {BODY}
          {FOOTER}
        </Held>,
      );
      await user.click(opener());
      await focused(await opened());
      const ways = {
        beside: async (): Promise<void> => {
          await user.click(document.documentElement);
        },
        button: async (): Promise<void> => {
          await user.click(screen.getByRole("button", { name: "Đóng" }));
        },
        escape: async (): Promise<void> => {
          await user.keyboard("{Escape}");
        },
      };

      await ways[way]();
      await gone();

      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
      expect(screen.getByRole("button", { name: "Đổi tên" })).toHaveFocus();
      expect(document.body).not.toHaveStyle({ overflow: "hidden" });
      expect(document.body.children).toHaveLength(1);
    },
  );

  it("stays open when the app does not take what it is told", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(
      <Dialog
        closeLabel="Đóng"
        onOpenChange={onOpenChange}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );

    await settled(screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }));
    await user.click(screen.getByRole("button", { name: "Đóng" }));

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(
      screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }),
    ).toBeVisible();
  });

  it("wears exactly the classes of its recipe on each part, at its size, with the app's on the window, the body and the footer", async () => {
    expect.assertions(2);

    render(
      <Dialog
        className="min-h-80"
        closeLabel="Đóng"
        size="lg"
        description="Tên này hiện trong danh sách."
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody className="grid">Nội dung</DialogBody>
        <DialogFooter className="justify-between">
          <button type="button">Lưu</button>
        </DialogFooter>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Đổi tên giọng đọc" });
    await settled(dialog);
    const close = screen.getByRole("button", { name: "Đóng" });
    const title = screen.getByRole("heading", { name: "Đổi tên giọng đọc" });

    expect({
      backdrop: dialog.parentElement?.previousElementSibling?.className,
      body: screen.getByText("Nội dung").className,
      closeTrigger: close.className,
      content: dialog.className,
      description: screen.getByText("Tên này hiện trong danh sách.").className,
      footer: screen.getByRole("button", { name: "Lưu" }).parentElement
        ?.className,
      header: close.parentElement?.className,
      heading: title.parentElement?.className,
      icon: close.firstElementChild?.getAttribute("class"),
      positioner: dialog.parentElement?.className,
      title: title.className,
    }).toStrictEqual({
      ...dialogRecipe({
        classNames: {
          body: "grid",
          content: "min-h-80",
          footer: "justify-between",
        },
        size: "lg",
      }),
    });

    expect(unnamedParts(dialogRecipe({ size: "lg" }))).toStrictEqual([]);
  });

  it("told not to close by a press beside it, stays open under one, and still closes by its button and by Escape", async () => {
    expect.assertions(4);

    vi.useFakeTimers();
    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(
      <Held closeOnOutsideClick={false} onOpenChange={onOpenChange}>
        {BODY}
        {FOOTER}
      </Held>,
    );
    await user.click(opener());
    const dialog = await opened();
    await focused(dialog);
    await settled(dialog);
    await passed();

    await user.click(document.documentElement);
    await passed();

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(dialog).toBeVisible();

    await user.keyboard("{Escape}");
    await gone();

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);

    await user.click(opener());
    await focused(await opened());
    await user.click(screen.getByRole("button", { name: "Đóng" }));
    await gone();

    expect(onOpenChange.mock.calls).toStrictEqual([[false], [false]]);
  });

  it("is an alert dialog to a screen reader when the app says so, named and described as a dialog is", async () => {
    expect.assertions(3);

    render(
      <Dialog
        closeLabel="Đóng"
        description="Giọng đọc này sẽ bị xóa vĩnh viễn."
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        role="alertdialog"
        title="Xóa giọng đọc này?"
      >
        {FOOTER}
      </Dialog>,
    );

    const dialog = screen.getByRole("alertdialog", {
      name: "Xóa giọng đọc này?",
    });
    await settled(dialog);

    expect(dialog).toHaveAccessibleDescription(
      "Giọng đọc này sẽ bị xóa vĩnh viễn.",
    );
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("hands the app's ref and id to the window, which its title and its description still name and describe", async () => {
    expect.assertions(4);

    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog
        closeLabel="Đóng"
        description="Tên này hiện trong danh sách."
        id="doi-ten"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        ref={ref}
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Đổi tên giọng đọc" });
    await settled(dialog);

    expect(ref.current).toBe(dialog);
    expect(dialog).toHaveAttribute("id", "doi-ten");
    expect(dialog).toHaveAccessibleDescription("Tên này hiện trong danh sách.");
    expect(document.querySelectorAll("#doi-ten")).toHaveLength(1);
  });

  it("hands the app's data attributes to the window, under its own", async () => {
    expect.assertions(4);

    render(
      <Dialog
        closeLabel="Đóng"
        data-part="của-app"
        data-state="của-app"
        data-testid="đổi-tên"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Đổi tên giọng đọc" });
    await settled(dialog);

    expect(dialog).toHaveAttribute("data-testid", "đổi-tên");
    expect(dialog).toHaveAttribute("data-part", "content");
    expect(dialog).toHaveAttribute("data-state", "open");
    expect(unnamedParts(dialogRecipe())).not.toContain("content");
  });

  it("gives the focus to the window that has the app's id when it opens", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held id="doi-ten">{BODY}</Held>);

    await user.click(opener());
    const dialog = await opened();
    await focused(dialog);

    expect(dialog).toHaveAttribute("id", "doi-ten");
  });

  it("hands the app's ref, id and data attributes to the element of the body, which keeps its own name", async () => {
    expect.assertions(4);

    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog
        closeLabel="Đóng"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody data-part="của-app" data-testid="phần" id="phan" ref={ref}>
          Nội dung
        </DialogBody>
      </Dialog>,
    );
    await settled(screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }));
    const element = screen.getByText("Nội dung");

    expect(ref.current).toBe(element);
    expect(element).toHaveAttribute("id", "phan");
    expect(element).toHaveAttribute("data-testid", "phần");
    expect(element).toHaveAttribute("data-part", "body");
  });

  it("hands the app's ref, id and data attributes to the element of the footer, which keeps its own name", async () => {
    expect.assertions(4);

    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog
        closeLabel="Đóng"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogFooter
          data-part="của-app"
          data-testid="phần"
          id="phan"
          ref={ref}
        >
          Nội dung
        </DialogFooter>
      </Dialog>,
    );
    await settled(screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }));
    const element = screen.getByText("Nội dung");

    expect(ref.current).toBe(element);
    expect(element).toHaveAttribute("id", "phan");
    expect(element).toHaveAttribute("data-testid", "phần");
    expect(element).toHaveAttribute("data-part", "footer");
  });

  it("taken out of the page while it is open, leaves a page that scrolls and that a screen reader meets", async () => {
    expect.assertions(4);

    const user = setupUser();
    const page = render(<p>Trang</p>);
    const held = render(<Held>{BODY}</Held>);
    await user.click(opener());
    await focused(await opened());
    await settled(await opened());

    expect(document.body).toHaveStyle({ overflow: "hidden" });
    expect(page.container).toHaveAttribute("aria-hidden", "true");

    held.unmount();

    expect(document.body).not.toHaveStyle({ overflow: "hidden" });
    expect(document.querySelectorAll("[aria-hidden], [inert]")).toHaveLength(0);
  });

  it("stays open on an Escape that hides the tooltip of a control in it, and closes on the next", async () => {
    expect.assertions(3);

    vi.useFakeTimers();
    const user = setupUser();
    const onOpenChange = vi.fn<OnOpenChange>();
    render(
      <Held onOpenChange={onOpenChange}>
        <DialogBody>
          <IconButton label="Sao chép liên kết">+</IconButton>
        </DialogBody>
      </Held>,
    );
    await user.click(opener());
    await settled(await opened());
    await passed();
    // The key says that the keyboard moves the focus, which jsdom, with
    // no layout, moves nowhere in what holds it: the test moves it.
    await user.keyboard("{Tab}");
    act(() => {
      screen.getByRole("button", { name: "Sao chép liên kết" }).focus();
    });
    await passed();

    expect(screen.getByText("Sao chép liên kết")).toBeVisible();

    await user.keyboard("{Escape}");
    await passed();

    expect([
      screen.queryByText("Sao chép liên kết") === null,
      onOpenChange.mock.calls,
    ]).toStrictEqual([true, []]);

    await user.keyboard("{Escape}");
    await gone();

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("names the button that closes, whose cross a screen reader does not meet", async () => {
    expect.assertions(2);

    render(
      <Dialog
        closeLabel="Đóng cửa sổ"
        onOpenChange={vi.fn<OnOpenChange>()}
        open
        title="Đổi tên giọng đọc"
      >
        <DialogBody>Nội dung</DialogBody>
      </Dialog>,
    );

    await settled(screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }));
    const close = screen.getByRole("button", { name: "Đóng cửa sổ" });

    expect(close).toHaveAttribute("type", "button");
    expect(close.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
