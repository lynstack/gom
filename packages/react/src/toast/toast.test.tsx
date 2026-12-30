import { StrictMode, act, createRef, useEffect } from "react";
import type { ToastAction, ToastOptions, ToastVariant } from "./toast.entry.ts";
import { Toaster, dismissToast, toast, toastRecipe } from "./toast.entry.ts";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { expectLogged } from "@gom/vitest-config/log";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Button } from "#src/button/button.entry.ts";
import { READY_AFTER_MS } from "#src/shared/said.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// Where a toast stands, how a pile looks, the layer over a dialog, what a
// tap does, and the time of a toast that takes the place of one that
// stayed are tested in a browser (`apps/site/browser/toast.test.ts`):
// jsdom lays nothing out, and Ark UI keeps its time by frames.

/** How long a toast that leaves by itself stays, and how long one takes to leave. */
const STAYS_MS = 6000;
const LEAVES_MS = 140;

/** What the pointer is on, which jsdom cannot tell Ark UI, since it lays nothing out. */
const pointer: { on: Element | undefined } = { on: undefined };

/**
 * A clock that the test moves, and a pointer that is on nothing: Ark UI
 * asks the page what the pointer is on, which jsdom has no answer for.
 */
function faked(): void {
  pointer.on = undefined;
  Object.defineProperty(document, "elementFromPoint", {
    configurable: true,
    value: () => pointer.on,
  });
  vi.useFakeTimers();
}

/** Lets `ms` pass, with what Ark UI and React do in them. */
async function pass(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

/** A page with a button and a Toaster, once the announcer's regions take words. */
async function page(extra?: ReactNode): Promise<void> {
  faked();
  render(
    <>
      <Button>Lưu</Button>
      <Toaster clearLabel="Xóa tất cả" closeLabel="Đóng" label="Thông báo" />
      {extra}
    </>,
  );
  await pass(READY_AFTER_MS);
}

/** Shows a toast as an app does, from outside React, and lets it appear. It gives the toast's id. */
async function show(options: ToastOptions): Promise<string> {
  const shown = { id: "" };
  act(() => {
    shown.id = toast(options);
  });
  await pass(50);
  return shown.id;
}

/** Shows a toast for each title, the first of them first. */
async function showEach(each: readonly string[]): Promise<void> {
  for (const title of each) {
    // Each toast is shown after the one before it has appeared, as presses come.
    // oxlint-disable-next-line no-await-in-loop
    await show({ title, variant: "warning" });
  }
}

/** The place the toasts stand in. */
function place(): HTMLElement {
  return screen.getByRole("region", { name: "Thông báo" });
}

/** The toasts in the page, each by its title, the newest first. */
function titles(): readonly (string | null)[] {
  return screen
    .queryAllByRole("group")
    .map(
      (one: Element) =>
        one.querySelector("[data-part='title']")?.textContent ?? "",
    );
}

/** The toasts that Ark UI stands in a pile. */
function piled(): readonly Element[] {
  return [...document.querySelectorAll("fieldset[data-overlap]")];
}

/** The lines that the announcer's region of `politeness` holds. */
function said(politeness: "assertive" | "polite"): readonly (string | null)[] {
  return [
    ...document.querySelectorAll(`[data-gom-announcer="${politeness}"] > *`),
  ].map((line: Element) => line.textContent);
}

/** A part of a page that says two things as it appears. */
function Arrived(): ReactNode {
  useEffect(() => {
    toast({ title: "Đã mở giọng đọc" });
    toast({ title: "Còn 2 lượt đọc" });
  }, []);
  return undefined;
}

describe(Toaster, () => {
  it("draws one region at the end of the page, named by its label, empty, which is no live region", async () => {
    expect.assertions(5);

    await page();

    expect([
      place().parentElement,
      document.body.lastElementChild,
    ]).toStrictEqual([document.body, place()]);
    expect(place()).toHaveAttribute("aria-live", "off");
    expect(place()).toBeEmptyDOMElement();
    expect(place()).toHaveAttribute("data-gom-toaster", "");
    expect(screen.getAllByRole("region")).toHaveLength(1);
  });

  it("places it on the layer of the toasts, by the recipe's class and not by a style of Ark UI, with the app's classes after", async () => {
    expect.assertions(2);

    faked();
    render(
      <Toaster
        className="mb-16"
        clearLabel="Xóa tất cả"
        closeLabel="Đóng"
        label="Thông báo"
      />,
    );
    await pass(0);

    expect(place().className).toBe("z-(--z-toast) outline-none mb-16");
    expect(place().style.zIndex).toBe("");
  });

  it("mounts the announcer's regions, ahead of the first words", async () => {
    expect.assertions(1);

    await page();

    expect(document.querySelectorAll("[data-gom-announcer]")).toHaveLength(2);
  });

  it.each([
    [false, "top"],
    [true, "bottom-end"],
  ] as const)(
    "on a screen that is 640 px wide or more, %s, stands the toasts at %s",
    async (wide: boolean, placement: string) => {
      expect.assertions(2);

      const asked: string[] = [];
      vi.stubGlobal("matchMedia", (query: string) => {
        asked.push(query);
        return Object.assign(new EventTarget(), {
          matches: wide,
          media: query,
        });
      });
      await page();

      expect(place()).toHaveAttribute("data-placement", placement);
      expect(asked).toContain("(min-width: 40rem)");
    },
  );

  it.each([[false], [true]])(
    "with placement bottom, stands the toasts at the bottom, at the middle, whether the screen is wide, %s, or not",
    async (wide: boolean) => {
      expect.assertions(2);

      vi.stubGlobal("matchMedia", (query: string) =>
        Object.assign(new EventTarget(), { matches: wide, media: query }),
      );
      faked();
      render(
        <Toaster
          clearLabel="Xóa tất cả"
          closeLabel="Đóng"
          label="Thông báo"
          placement="bottom"
        />,
      );
      await pass(0);

      expect(place()).toHaveAttribute("data-placement", "bottom");
      expect(place()).toHaveAttribute("data-align", "center");
    },
  );

  it("hands the app's ref and data attributes to the place, which keeps each attribute of its own", async () => {
    expect.assertions(3);

    faked();
    const ref = createRef<HTMLDivElement>();
    render(
      <Toaster
        clearLabel="Xóa tất cả"
        closeLabel="Đóng"
        data-gom-toaster="của-app"
        data-part="của-app"
        data-placement="của-app"
        data-testid="thông-báo"
        label="Thông báo"
        ref={ref}
      />,
    );
    await pass(0);

    expect(ref.current).toBe(place());
    expect(place()).toHaveAttribute("data-testid", "thông-báo");
    expect([
      place().dataset["gomToaster"],
      place().dataset["part"],
      place().dataset["placement"],
    ]).toStrictEqual([
      "",
      "group",
      expect.stringMatching(/^(?:top|bottom-end)$/u),
    ]);
  });

  it("takes an attribute of the app's off the place when the app no longer gives it, and writes the one it gives", async () => {
    expect.assertions(2);

    faked();
    const drawn = render(
      <Toaster
        clearLabel="Xóa tất cả"
        closeLabel="Đóng"
        data-testid="thông-báo"
        label="Thông báo"
      />,
    );
    await pass(0);
    drawn.rerender(
      <Toaster
        clearLabel="Xóa tất cả"
        closeLabel="Đóng"
        data-trang="cài-đặt"
        label="Thông báo"
      />,
    );

    expect(place()).not.toHaveAttribute("data-testid");
    expect(place()).toHaveAttribute("data-trang", "cài-đặt");
  });

  it("draws nothing on a server", () => {
    expect(
      renderToString(
        <Toaster clearLabel="Xóa tất cả" closeLabel="Đóng" label="Thông báo" />,
      ),
    ).toBe("");
  });
});

describe(toast, () => {
  it("shows a toast in the place: a group named by its title, with the button that closes it, and gives its id", async () => {
    expect.assertions(5);

    await page();
    const id = await show({ title: "Đã sao chép liên kết" });
    const shown = screen.getByRole("group", { name: "Đã sao chép liên kết" });

    expect(id).toMatch(/^toast-\d+$/u);
    expect([shown.parentElement, shown.tagName]).toStrictEqual([
      place(),
      "FIELDSET",
    ]);
    expect(shown).not.toHaveAttribute("aria-describedby");
    expect(within(shown).getAllByRole("button")).toStrictEqual([
      within(shown).getByRole("button", { name: "Đóng" }),
    ]);
    expect(shown.querySelector("[data-part='mark']")).toBeNull();
  });

  it("describes the toast by its description, and draws its action after its words", async () => {
    expect.assertions(4);

    await page();
    await show({
      action: { label: "Hoàn tác", onClick: vi.fn<() => void>() },
      description: "Giọng của Lan không còn trong thư viện.",
      title: "Đã xoá giọng đọc",
    });
    const shown = screen.getByRole("group", { name: "Đã xoá giọng đọc" });

    expect(shown).toHaveAccessibleDescription(
      "Giọng của Lan không còn trong thư viện.",
    );
    expect(
      within(shown)
        .getAllByRole("button")
        .map((button: Element) => button.textContent),
    ).toStrictEqual(["Hoàn tác", ""]);
    expect(
      within(shown).getByRole("button", { name: "Hoàn tác" }).parentElement,
    ).toHaveAttribute("data-part", "body");
    expect(
      shown.querySelectorAll(
        "[data-part='words'] > [data-part='title'], [data-part='words'] > [data-part='description']",
      ),
    ).toHaveLength(2);
  });

  it.each(["success", "warning", "destructive"] as const)(
    "names each part of a %s toast on the page, in the classes of its recipe, with its mark hidden from a screen reader",
    async (variant: "destructive" | "success" | "warning") => {
      expect.assertions(2);

      await page();
      await show({ title: "Đã lưu bản nháp", variant });
      await show({
        action: { label: "Thử lại", onClick: vi.fn<() => void>() },
        description: "Hãy kiểm tra kết nối.",
        title: "Chưa gửi được",
        variant,
      });

      expect(unnamedParts(toastRecipe({ variant }))).toStrictEqual([]);
      expect(document.querySelector("[data-part='mark']")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    },
  );

  it("leaves the focus where it is", async () => {
    expect.assertions(1);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await show({ title: "Đã lưu" });

    expect(screen.getByRole("button", { name: "Lưu" })).toHaveFocus();
  });

  it.each([
    ["neutral", "polite"],
    ["success", "polite"],
    ["warning", "polite"],
    ["destructive", "assertive"],
  ] as const)(
    "reads a %s toast once, its title then its description, and is %s",
    async (
      variant: NonNullable<ToastOptions["variant"]>,
      politeness: "assertive" | "polite",
    ) => {
      expect.assertions(3);

      await page();
      await show({
        description: "Hãy kiểm tra kết nối.",
        title: "Chưa gửi được",
        variant,
      });
      await pass(1000);

      expect(said(politeness)).toStrictEqual([
        "Chưa gửi được\nHãy kiểm tra kết nối.",
      ]);
      expect([...said("assertive"), ...said("polite")]).toHaveLength(1);
      expect(
        screen.getByRole("group", { name: "Chưa gửi được" }),
      ).not.toHaveAttribute("aria-live");
    },
  );

  it("reads the words as they are drawn, of a title that is an element of the app", async () => {
    expect.assertions(1);

    await page();
    await show({
      title: (
        <span>
          Đã lưu <b>3</b> dòng
        </span>
      ),
    });

    expect(said("polite")).toStrictEqual(["Đã lưu 3 dòng"]);
  });

  it.each(["neutral", "success"] as const)(
    "lets a %s toast leave by itself after 6 seconds, and takes it out of the page once it has left",
    async (variant: "neutral" | "success") => {
      expect.assertions(3);

      await page();
      await show({ title: "Đã lưu", variant });
      await pass(STAYS_MS - 150);

      expect(screen.getByRole("group")).toHaveAttribute("data-state", "open");

      await pass(150);

      expect(screen.getByRole("group")).toHaveAttribute("data-state", "closed");

      await pass(LEAVES_MS + 50);

      expect(titles()).toStrictEqual([]);
    },
  );

  it.each([
    ["a warning", { title: "Đã lưu, trừ 2 dòng", variant: "warning" }],
    ["a failure", { title: "Chưa lưu được", variant: "destructive" }],
    [
      "a toast with an action",
      {
        action: { label: "Hoàn tác", onClick: (): void => undefined },
        title: "Đã xoá",
      },
    ],
  ] as const)(
    "keeps %s until it is closed",
    async (_what: string, options: ToastOptions) => {
      expect.assertions(1);

      await page();
      await show(options);
      await pass(STAYS_MS * 10);

      expect(screen.getByRole("group")).toHaveAttribute("data-state", "open");
    },
  );

  it("stops the time of a toast while the pointer is on the toasts, and goes on when it has left", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await show({ title: "Đã lưu" });
    pointer.on = screen.getByRole("group");
    await user.hover(screen.getByRole("group"));
    await pass(STAYS_MS * 2);

    expect(screen.getByRole("group")).toHaveAttribute("data-state", "open");

    pointer.on = document.body;
    await user.unhover(screen.getByRole("group"));
    await pass(STAYS_MS + LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("stops the time of a toast while the focus is in the toasts, and goes on when it has left", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await show({ title: "Đã lưu" });
    await user.tab();

    expect(screen.getByRole("group")).toHaveFocus();

    await pass(STAYS_MS * 2);

    expect(screen.getByRole("group")).toHaveAttribute("data-state", "open");

    await user.tab({ shift: true });
    await pass(STAYS_MS + LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("with the id of a toast that shows, takes its place, is read again, and stays 6 seconds from then", async () => {
    expect.assertions(5);

    await page();
    const first = await show({ id: "chep", title: "Đã sao chép liên kết" });
    await pass(4000);
    const second = await show({
      description: "Lần thứ hai.",
      id: "chep",
      title: "Đã sao chép lại",
    });

    expect([first, second]).toStrictEqual(["chep", "chep"]);
    expect(titles()).toStrictEqual(["Đã sao chép lại"]);
    expect(said("polite")).toStrictEqual([
      "Đã sao chép liên kết",
      "Đã sao chép lại\nLần thứ hai.",
    ]);

    await pass(STAYS_MS - 250);

    expect(screen.getByRole("group")).toHaveAttribute("data-state", "open");

    await pass(250 + LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("with the id of a toast that stays, takes its place as one that a person closes no longer: its action is gone", async () => {
    expect.assertions(2);

    await page();
    await show({
      action: { label: "Huỷ", onClick: vi.fn<() => void>() },
      id: "tep",
      title: "Đang tải tệp lên",
    });
    await show({ id: "tep", title: "Đã tải tệp lên", variant: "success" });

    expect(titles()).toStrictEqual(["Đã tải tệp lên"]);
    expect(screen.queryByRole("button", { name: "Huỷ" })).toBeNull();
  });

  it("with the id of a toast that is leaving, shows a new toast at once", async () => {
    expect.assertions(2);

    await page();
    await show({ id: "chep", title: "Đã sao chép liên kết" });
    act(() => {
      dismissToast("chep");
    });
    await pass(20);

    expect(screen.getByRole("group")).toHaveAttribute("data-state", "closed");

    await show({ id: "chep", title: "Đã sao chép lại" });
    await pass(LEAVES_MS * 2);

    expect([
      titles(),
      document.querySelectorAll("fieldset[data-state='open']").length,
    ]).toStrictEqual([["Đã sao chép lại"], 1]);
  });

  it("does the action at a press, and closes the toast", async () => {
    expect.assertions(2);

    const undo = vi.fn<() => void>();
    const user = setupUser();
    await page();
    await show({ action: { label: "Hoàn tác", onClick: undo }, title: "Xoá" });
    await user.click(screen.getByRole("button", { name: "Hoàn tác" }));
    await pass(LEAVES_MS + 50);

    expect(undo).toHaveBeenCalledOnce();
    expect(titles()).toStrictEqual([]);
  });

  it("closes by its button, and by Escape while the focus is in it, and Escape closes none while the focus is elsewhere", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await showEach(["Một", "Hai"]);
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await user.keyboard("{Escape}");
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual(["Hai", "Một"]);

    await user.click(
      within(screen.getByRole("group", { name: "Hai" })).getByRole("button"),
    );
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual(["Một"]);

    await user.tab();
    await user.keyboard("{Escape}");
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("called twice from one effect of a part drawn after the Toaster, shows both toasts, and React logs nothing", async () => {
    expect.assertions(1);

    await page();
    render(<Arrived />);
    await pass(50);

    expect(titles()).toStrictEqual(["Còn 2 lượt đọc", "Đã mở giọng đọc"]);
  });

  it("takes its variant and its action as the types the entry exports", async () => {
    expect.assertions(1);

    await page();
    const variant: ToastVariant = "success";
    const action: ToastAction = {
      label: "Hoàn tác",
      onClick: vi.fn<() => void>(),
    };
    await show({ action, title: "Đã lưu", variant });

    expect(screen.getByRole("button", { name: "Hoàn tác" })).toBeVisible();
  });

  it("shows nothing with no Toaster in the page, warns of it, and still gives an id", () => {
    render(<Button>Lưu</Button>);

    expect(toast({ id: "chep", title: "Đã sao chép" })).toBe("chep");
    expect(screen.queryByRole("group")).toBeNull();

    expectLogged("warn", /toast\(\) was called with no Toaster/u);
  });

  it("shows nothing of a toast that was asked for before the Toaster was in the page", async () => {
    expect.assertions(2);

    faked();
    toast({ title: "Sớm quá" });
    await page();

    expect(titles()).toStrictEqual([]);

    expectLogged("warn", /toast\(\) was called with no Toaster/u);
  });
});

describe(dismissToast, () => {
  it("closes the toast that has the id, and no other, and does nothing for an id that none has", async () => {
    expect.assertions(2);

    await page();
    await showEach(["Một", "Hai"]);
    const third = await show({ title: "Ba", variant: "warning" });
    act(() => {
      dismissToast(third);
      dismissToast("không có");
    });
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual(["Hai", "Một"]);

    act(() => {
      dismissToast();
    });
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("with no id, closes every toast, and forgets those that wait", async () => {
    expect.assertions(2);

    await page();
    await showEach(["1", "2", "3", "4", "5", "6", "7", "8"]);

    expect(titles()).toHaveLength(6);

    act(() => {
      dismissToast();
    });
    await pass(LEAVES_MS * 4);

    expect(titles()).toStrictEqual([]);
  });

  it("does nothing with no Toaster in the page", () => {
    expect(() => {
      dismissToast();
      dismissToast("chep");
    }).not.toThrow();
  });
});

describe("more than one toast", () => {
  it("stand in a pile, the newest in front", async () => {
    expect.assertions(3);

    await page();
    await showEach(["Một", "Hai"]);

    expect(titles()).toStrictEqual(["Hai", "Một"]);
    expect(piled()).toHaveLength(2);
    expect(screen.getAllByRole("group")[0]).toHaveAttribute("data-first");
  });

  it("the pile spreads under the pointer, and closes up when it has left", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await showEach(["Một", "Hai", "Ba", "Bốn"]);
    pointer.on = screen.getByRole("group", { name: "Bốn" });
    await user.hover(screen.getByRole("group", { name: "Bốn" }));
    await pass(50);

    expect(piled()).toHaveLength(0);

    pointer.on = document.body;
    await user.unhover(screen.getByRole("group", { name: "Bốn" }));
    await pass(50);

    expect(piled()).toHaveLength(4);
  });

  it("the pile spreads when the focus comes into it by Tab, and closes up when it has left", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await showEach(["Một", "Hai"]);
    await user.tab();
    await pass(50);

    expect(screen.getByRole("group", { name: "Hai" })).toHaveFocus();
    expect(piled()).toHaveLength(0);

    await user.tab({ shift: true });
    await pass(50);

    expect(piled()).toHaveLength(2);
  });

  it("the pile stays spread when the pointer leaves it while the focus is in it, and closes up when the focus has left too", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await showEach(["Một", "Hai"]);
    await user.tab();
    await user.hover(screen.getByRole("group", { name: "Hai" }));
    await user.unhover(screen.getByRole("group", { name: "Hai" }));
    await pass(50);

    expect(screen.getByRole("group", { name: "Hai" })).toHaveFocus();
    expect(piled()).toHaveLength(0);

    await user.tab({ shift: true });
    await pass(50);

    expect(piled()).toHaveLength(2);
  });

  it("the pile spreads at Alt+T, which moves the focus to the place the toasts stand in", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await showEach(["Một", "Hai"]);
    await user.keyboard("{Alt>}t{/Alt}");
    await pass(50);

    expect(place()).toHaveFocus();
    expect(piled()).toHaveLength(0);
  });

  it("another toast leaves the toasts spread while the focus is in them, and they close up, with it, when the focus has left", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await showEach(["Một", "Hai"]);
    await user.tab();
    await showEach(["Ba"]);

    expect(piled()).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await pass(50);

    expect(piled()).toHaveLength(3);
  });

  it("when one is left, it stays as it is, with the pointer gone too", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await showEach(["Một", "Hai"]);
    await user.click(
      within(screen.getByRole("group", { name: "Một" })).getByRole("button"),
    );
    pointer.on = document.body;
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual(["Hai"]);
    expect(screen.queryByRole("button", { name: "Xóa tất cả" })).toBeNull();
  });

  it("six are open at most: another waits until one leaves, a failure before the rest, and is read when it shows", async () => {
    expect.assertions(4);

    await page();
    const first = await show({ title: "1", variant: "warning" });
    await showEach(["2", "3", "4", "5", "6", "7"]);
    await show({ title: "Hỏng", variant: "destructive" });

    expect(titles()).toStrictEqual(["6", "5", "4", "3", "2", "1"]);
    expect(said("assertive")).toStrictEqual([]);

    act(() => {
      dismissToast(first);
    });
    await pass(LEAVES_MS + 100);

    expect(titles()).toHaveLength(6);
    expect([titles()[0], said("assertive")]).toStrictEqual(["Hỏng", ["Hỏng"]]);
  });
});

/** The button that closes every toast. */
function clear(): HTMLElement {
  return screen.getByRole("button", { name: "Xóa tất cả" });
}

describe("the button that closes every toast", () => {
  it("is not drawn for one toast, which its own button closes", async () => {
    expect.assertions(1);

    await page();
    await showEach(["Một"]);

    expect(screen.queryByRole("button", { name: "Xóa tất cả" })).toBeNull();
  });

  it("is drawn once for two or more, after the oldest toast and in none, in the place the toasts stand in, with the style Ark UI writes on that toast but what takes the pointer", async () => {
    expect.assertions(5);

    await page();
    await showEach(["Một", "Hai", "Ba"]);
    const oldest = screen.getByRole("group", { name: "Một" });

    expect(screen.getAllByRole("button", { name: "Xóa tất cả" })).toHaveLength(
      1,
    );
    expect([
      clear().parentElement,
      clear().previousElementSibling,
    ]).toStrictEqual([place(), oldest]);
    expect(place().lastElementChild).toBe(clear());
    expect([
      clear().style.getPropertyValue("--offset"),
      clear().style.position,
      clear().style.pointerEvents,
    ]).toStrictEqual([
      oldest.style.getPropertyValue("--offset"),
      "absolute",
      "",
    ]);
    expect(clear()).toHaveAttribute("data-state", "open");
  });

  it("at a press closes every toast that shows, and those that wait then show", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await showEach(["1", "2", "3", "4", "5", "6", "7", "8"]);

    expect(titles()).toHaveLength(6);

    await user.click(clear());
    await pass(20);

    expect(clear()).toHaveAttribute("data-state", "closed");

    await pass(LEAVES_MS * 2);

    expect(titles()).toStrictEqual(["8", "7"]);
  });

  it("pressed by the keyboard, sends the focus back to where it was before it came into the toasts", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await showEach(["Một", "Hai"]);
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();

    expect(clear()).toHaveFocus();

    await user.keyboard("{Enter}");
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
    expect(screen.getByRole("button", { name: "Lưu" })).toHaveFocus();
  });

  it("pressed by the keyboard while the pointer is on the toasts, sends the focus back all the same: Ark UI would wait for the pointer to leave, and the toasts are gone by then", async () => {
    expect.assertions(2);

    const user = setupUser();
    await page();
    await user.click(screen.getByRole("button", { name: "Lưu" }));
    await showEach(["Một", "Hai"]);
    pointer.on = screen.getByRole("group", { name: "Hai" });
    await user.hover(screen.getByRole("group", { name: "Hai" }));
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    await user.keyboard("{Enter}");
    await pass(LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
    expect(screen.getByRole("button", { name: "Lưu" })).toHaveFocus();
  });

  it("pressed by the pointer, lets the focus go, so that the time of the toasts that then show goes on", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await show({ title: "1" });
    await showEach(["2", "3", "4", "5", "6"]);
    await show({ title: "7" });
    pointer.on = clear();
    await user.click(clear());
    await pass(LEAVES_MS * 2);

    expect(titles()).toStrictEqual(["7"]);
    expect(place().contains(document.activeElement)).toBe(false);

    pointer.on = document.body;
    await user.unhover(screen.getByRole("group"));
    await pass(STAYS_MS + LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });

  it("pressed by the pointer where a button takes no focus, as in Safari on a Mac, lets go of the focus that the press gave the place instead", async () => {
    expect.assertions(3);

    const user = setupUser();
    await page();
    await show({ title: "1" });
    await showEach(["2", "3", "4", "5", "6"]);
    await show({ title: "7" });
    pointer.on = clear();
    await user.hover(clear());
    place().focus();
    // Ark UI hears of the focus a turn later, as it does before a press ends.
    await pass(1);

    expect(place()).toHaveFocus();

    // `fireEvent` presses and moves no focus, as that browser does.
    fireEvent.click(clear());
    await pass(LEAVES_MS * 2);

    expect(place().contains(document.activeElement)).toBe(false);

    pointer.on = document.body;
    await user.unhover(screen.getByRole("group"));
    await pass(STAYS_MS + LEAVES_MS + 50);

    expect(titles()).toStrictEqual([]);
  });
});

describe("two Toasters", () => {
  it("the first draws the place, and the second nothing but a warning: a toast shows once and is read once", async () => {
    expect.assertions(4);

    await page(
      <Toaster
        clearLabel="Clear all"
        closeLabel="Close"
        label="Notifications"
      />,
    );
    await show({ title: "Đã lưu" });

    expect(screen.getAllByRole("region")).toStrictEqual([place()]);
    expect(titles()).toStrictEqual(["Đã lưu"]);
    expect(said("polite")).toStrictEqual(["Đã lưu"]);

    expectLogged("warn", /a second Toaster is in the page/u);
  });

  it("in two roots of React share the toasts: the first drawn shows them", async () => {
    expect.assertions(3);

    await page();
    render(
      <Toaster
        clearLabel="Clear all"
        closeLabel="Close"
        label="Notifications"
      />,
    );
    await show({ title: "Đã lưu" });

    expect(screen.getAllByRole("region")).toStrictEqual([place()]);
    expect(titles()).toStrictEqual(["Đã lưu"]);

    expectLogged("warn", /a second Toaster is in the page/u);
  });

  it("once the first has left the page, the second shows the toasts that show and the next one, and reads no toast again", async () => {
    expect.assertions(5);

    faked();
    const first = render(
      <Toaster clearLabel="Xóa tất cả" closeLabel="Đóng" label="Thông báo" />,
    );
    render(
      <Toaster
        clearLabel="Clear all"
        closeLabel="Close"
        label="Notifications"
      />,
    );
    await pass(READY_AFTER_MS);
    await show({ title: "Một", variant: "warning" });
    first.unmount();
    await pass(50);

    expect(
      screen.getByRole("region", { name: "Notifications" }),
    ).toBeInTheDocument();
    expect(titles()).toStrictEqual(["Một"]);

    await show({ title: "Hai" });

    expect(titles()).toStrictEqual(["Hai", "Một"]);
    expect(said("polite")).toStrictEqual(["Một", "Hai"]);

    expectLogged("warn", /a second Toaster is in the page/u);
  });

  it("of another copy of the library: one that finds the place of another in the page draws nothing, and shows nothing", async () => {
    expect.assertions(3);

    const other = document.createElement("div");
    other.dataset["gomToaster"] = "";
    document.body.append(other);
    await page();
    await show({ title: "Đã lưu" });
    other.remove();

    expect(screen.queryByRole("region")).toBeNull();
    expect(titles()).toStrictEqual([]);

    expectLogged("warn", /toast\(\) was called with no Toaster/u);
  });
});

describe("a Toaster that leaves the page", () => {
  it("takes its toasts with it, those that wait too: the next one starts with none, and counts from none", async () => {
    expect.assertions(3);

    faked();
    const first = render(
      <Toaster clearLabel="Xóa tất cả" closeLabel="Đóng" label="Thông báo" />,
    );
    await pass(READY_AFTER_MS);
    await showEach(["1", "2", "3", "4", "5", "6", "7"]);
    first.unmount();

    expect(screen.queryByRole("group")).toBeNull();

    await page();

    expect(titles()).toStrictEqual([]);

    await showEach(["Một", "Hai", "Ba"]);

    expect(titles()).toStrictEqual(["Ba", "Hai", "Một"]);
  });

  it("drawn twice by React's strict mode, draws one region, and reads a toast once", async () => {
    expect.assertions(2);

    faked();
    render(
      <StrictMode>
        <Toaster clearLabel="Xóa tất cả" closeLabel="Đóng" label="Thông báo" />
      </StrictMode>,
    );
    await pass(READY_AFTER_MS);
    await show({ title: "Đã lưu" });

    expect(screen.getAllByRole("region")).toHaveLength(1);
    expect(said("polite")).toStrictEqual(["Đã lưu"]);
  });
});
