import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import { announce, mountAnnouncer } from "./announce.entry.ts";
import { Dialog } from "#src/dialog/dialog.entry.ts";
import type { Politeness } from "./announce.entry.ts";

/** How long words stay in a region. */
const SAID_FOR_MS = 7000;

/** The announcer's regions, in the order they stand in the page. */
function regions(): readonly Element[] {
  return [...document.querySelectorAll("[data-gom-announcer]")];
}

/**
 * A page that has no announcer, on a clock that the test moves. The
 * regions are children of body, so they outlive what a test rendered:
 * each test starts by taking them out.
 */
function unmounted(): void {
  for (const region of regions()) {
    region.remove();
  }
  vi.useFakeTimers();
}

/** The announcer's regions, in the page long enough to take words at once. */
function mounted(): void {
  unmounted();
  mountAnnouncer();
  vi.advanceTimersByTime(READY_AFTER_MS);
}

describe("the announcer's regions", () => {
  it("are two children of body, one for each politeness, which say what is added to them", () => {
    unmounted();
    mountAnnouncer();

    expect(
      regions().map((region: Element) => [
        region.parentElement,
        region.getAttribute("aria-live"),
        region.getAttribute("role"),
        region.getAttribute("aria-atomic"),
        region.getAttribute("aria-relevant"),
      ]),
    ).toStrictEqual([
      [document.body, "assertive", "log", "false", "additions"],
      [document.body, "polite", "log", "false", "additions"],
    ]);
  });

  it("are hidden from the eye, and not from a screen reader", () => {
    unmounted();
    mountAnnouncer();

    expect(regions()).toHaveLength(2);

    for (const region of regions()) {
      expect(region).toHaveStyle({
        clipPath: "inset(50%)",
        height: "1px",
        overflow: "hidden",
        position: "absolute",
        width: "1px",
      });
      expect(region).not.toHaveAttribute("aria-hidden");
      expect(region).not.toHaveAttribute("hidden");
    }
  });

  it("are mounted once, however often they are asked for, and hold no words", () => {
    unmounted();
    mountAnnouncer();
    mountAnnouncer();

    expect(regions()).toHaveLength(2);
    expect([said("assertive"), said("polite")]).toStrictEqual([[], []]);
  });

  it("are shared by a second copy of the module, which finds them in the page", async () => {
    expect.assertions(2);

    mounted();
    vi.resetModules();
    const copy = await import("./announce.entry.ts");

    copy.mountAnnouncer();
    copy.announce("Đã lưu");

    expect(copy.announce).not.toBe(announce);
    expect([regions().length, said("polite")]).toStrictEqual([2, ["Đã lưu"]]);
  });

  it("are made again when the page has lost them", () => {
    mounted();
    for (const region of regions()) {
      region.remove();
    }

    announce("Đã lưu");
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect([regions().length, said("polite")]).toStrictEqual([2, ["Đã lưu"]]);
  });

  it("are the announcer's own, and not another live region that the page marks as an announcer", () => {
    const other = document.createElement("span");
    other.dataset["liveAnnouncer"] = "true";
    other.setAttribute("aria-live", "polite");
    mounted();
    document.body.append(other);

    announce("Đã lưu");

    expect([other.childElementCount, said("polite")]).toStrictEqual([
      0,
      ["Đã lưu"],
    ]);
  });
});

describe(announce, () => {
  it("says words politely when no politeness is given", () => {
    mounted();

    announce("Đã lưu thay đổi");

    expect([said("assertive"), said("polite")]).toStrictEqual([
      [],
      ["Đã lưu thay đổi"],
    ]);
  });

  it.each([
    ["assertive", "polite"],
    ["polite", "assertive"],
  ] as const)(
    "says %s words in the region of that politeness, and not in the %s one",
    (politeness: Politeness, other: Politeness) => {
      mounted();

      announce("Chưa lưu được", politeness);

      expect([said(politeness), said(other)]).toStrictEqual([
        ["Chưa lưu được"],
        [],
      ]);
    },
  );

  it("says the same words again, in a line of their own", () => {
    mounted();

    announce("Đã chép");
    announce("Đã chép");

    expect(said("polite")).toStrictEqual(["Đã chép", "Đã chép"]);
  });

  it("says words as text, and draws no markup of them", () => {
    mounted();

    announce("<b>Đã lưu</b>");

    expect(said("polite")).toStrictEqual(["<b>Đã lưu</b>"]);
    expect(document.querySelector("[data-gom-announcer] b")).toBeNull();
  });

  it.each(["", "   ", "\n"])("says nothing of %j", (words: string) => {
    mounted();

    announce(words);

    expect([said("assertive"), said("polite")]).toStrictEqual([[], []]);
  });

  it("mounts the regions first, and gives them the words once a screen reader has met them", () => {
    unmounted();

    announce("Đã lưu");
    announce("Chưa lưu được", "assertive");

    expect([regions().length, said("polite"), said("assertive")]).toStrictEqual(
      [2, [], []],
    );

    vi.advanceTimersByTime(READY_AFTER_MS - 1);

    expect([said("polite"), said("assertive")]).toStrictEqual([[], []]);

    vi.advanceTimersByTime(1);

    expect([said("polite"), said("assertive")]).toStrictEqual([
      ["Đã lưu"],
      ["Chưa lưu được"],
    ]);
  });

  it("keeps the order of words that waited for the regions and of words that did not", () => {
    unmounted();

    announce("Một");
    vi.advanceTimersByTime(READY_AFTER_MS / 2);
    announce("Hai");
    vi.advanceTimersByTime(READY_AFTER_MS / 2);
    announce("Ba");

    expect(said("polite")).toStrictEqual(["Một", "Hai", "Ba"]);
  });

  it("takes a line out once it has been read, and not before", () => {
    mounted();

    announce("Đã lưu");
    vi.advanceTimersByTime(SAID_FOR_MS - 1);
    announce("Đã chép");

    expect(said("polite")).toStrictEqual(["Đã lưu", "Đã chép"]);

    vi.advanceTimersByTime(1);

    expect(said("polite")).toStrictEqual(["Đã chép"]);

    vi.advanceTimersByTime(SAID_FOR_MS);

    expect([said("polite"), regions().length]).toStrictEqual([[], 2]);
  });

  it("leaves the focus where a person types, and what they typed", async () => {
    expect.assertions(2);

    mounted();
    const user = setupUser();
    render(<input aria-label="Ghi chú" />);
    const input = screen.getByRole("textbox", { name: "Ghi chú" });

    await user.type(input, "Ấn");
    announce("Đã lưu", "assertive");
    await user.keyboard("ỗ");

    expect(input).toHaveFocus();
    expect(input).toHaveValue("Ấnỗ");
  });
});

/** What the page holds beside the dialog, which the dialog hides. */
function page(): HTMLElement {
  return screen.getByRole("main", { hidden: true });
}

/**
 * A page with an open dialog, once the dialog has hidden the page, which
 * Ark UI does a frame after the dialog is drawn.
 */
async function underDialog(): Promise<void> {
  render(
    <>
      <main>Trang</main>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={vi.fn<(open: boolean) => void>()}
        open
        title="Đổi tên giọng đọc"
      >
        Tên mới
      </Dialog>
    </>,
  );
  await waitFor(() => {
    if (page().closest("[aria-hidden='true']") === null) {
      throw new Error("Still waiting until the dialog has hidden the page.");
    }
  });
}

/** The announcer's regions that a screen reader cannot reach, or that are not children of body. */
function unreached(): readonly Element[] {
  return regions().filter(
    (region: Element) =>
      region.closest("[aria-hidden='true'], [inert]") !== null ||
      region.parentElement !== document.body,
  );
}

/** Takes the announcer out of the page, on the real clock that Ark UI's frame needs. */
function cleared(): void {
  unmounted();
  vi.useRealTimers();
}

describe("the announcer under a dialog, which hides the page from a screen reader", () => {
  it("leaves to a screen reader the regions that were in the page before the dialog opened", async () => {
    expect.assertions(1);

    cleared();
    mountAnnouncer();

    await underDialog();

    expect([regions().length, unreached()]).toStrictEqual([2, []]);
  });

  it("leaves to a screen reader the regions that are mounted while the dialog is open", async () => {
    expect.assertions(1);

    cleared();
    await underDialog();

    mountAnnouncer();

    expect([regions().length, unreached()]).toStrictEqual([2, []]);
  });

  it("says words while the dialog is open", async () => {
    expect.assertions(2);

    cleared();
    mountAnnouncer();
    await underDialog();
    vi.useFakeTimers();
    vi.advanceTimersByTime(READY_AFTER_MS);

    announce("Chưa lưu được", "assertive");

    expect(said("assertive")).toStrictEqual(["Chưa lưu được"]);
    expect(
      screen.getByRole("dialog", { name: "Đổi tên giọng đọc" }),
    ).toBeVisible();
  });
});
