/**
 * The contract of Toast, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it. A toast is shown by a
 * call, so a test presses the button of a case that makes it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  TYPEFACE,
  forceColors,
  pressShiftTab,
  pressTab,
} from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  focusOf,
  open,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How far the toasts stand from the edges of the screen, and each from the next, in px. */
const FROM_EDGE = 16;
const GAP = 8;

/** The room a line of words has above and under it, inside its box, for the marks that stand over it, in px. */
const LINE_ROOM = 4;

/** How long a toast that leaves by itself stays, in ms. */
const STAYS_MS = 6000;

/** Each case: its address, and the name of the button that shows its toast. */
const CASES = [
  ["toast/saved", "Save"],
  ["toast/failed", "Send the invitation"],
  ["toast/warned", "Save"],
  ["toast/with-action", "Delete the voice"],
  ["toast/one-for-one", "Copy the link"],
  ["toast/pile", "Upload a file"],
  ["toast/neutral", "Sao chép liên kết"],
  ["toast/success", "Lưu thay đổi"],
  ["toast/warning", "Lưu văn bản"],
  ["toast/destructive", "Gửi lời mời"],
  ["toast/stacked-accents", "Lưu bản nháp"],
  ["toast/long-action", "Chuyển bài"],
  ["toast/two", "Lưu trữ hai lần"],
  ["toast/five", "Làm năm việc"],
  ["toast/replaced", "Tải tệp lên"],
  ["toast/must-read", "Save the voice"],
] as const;

/**
 * A page of each kind that the site draws: the first page, the page of
 * every case, Toast's page of the docs, a page of the docs that draws no
 * component, a case of Toast alone, and a case of another component.
 */
const EVERY_KIND = [
  "/jade",
  "/jade/cases",
  "/jade/docs/components/toast",
  "/jade/docs/architecture",
  "/jade/cases/toast/saved",
  "/jade/cases/button/primary",
] as const;

/** The place the toasts stand in, which the layout of the site draws, and names. */
function placeOf(page: Page): Locator {
  return page.getByRole("region", { name: "Notifications" });
}

/** The toasts in the page, the newest first: each is a group in their place, so no group of a case is taken for one. */
function toastsOf(page: Page): Locator {
  return placeOf(page).getByRole("group");
}

/** The part named `name` of `toast`, as the page carries it. */
function partOf(toast: Readonly<Locator>, name: string): Locator {
  return toast.locator(`[data-part='${name}']`);
}

/** Presses the button named `shows`, as often as `times`. */
async function press(page: Page, shows: string, times = 1): Promise<void> {
  await page
    .getByRole("button", { exact: true, name: shows })
    .click({ clickCount: times });
}

/**
 * Waits until each toast of the page stands where it must. A toast
 * that Ark UI has only just drawn stands beyond the edge it comes from,
 * and moves nothing yet: it starts once Ark UI marks it as mounted.
 */
async function allStill(page: Page): Promise<void> {
  await expect(toastsOf(page).first()).toBeVisible();
  await expect(toastsOf(page).first()).toHaveAttribute("data-mounted", "");
  await expect
    .poll(async () => {
      const running = await toastsOf(page).evaluateAll(
        (toasts: readonly Element[]) =>
          toasts.flatMap((toast: Element) => toast.getAnimations()).length,
      );
      return running;
    })
    .toBe(0);
}

/**
 * Opens the page at `address`, which draws one case, presses its button
 * named `shows`, and gives the newest toast once it stands still.
 */
async function showToast(
  page: Page,
  address: string,
  shows: string,
): Promise<Locator> {
  await open(page, address);
  await press(page, shows);
  await allStill(page);
  return toastsOf(page).first();
}

/** The same in jade and light, for what no theme changes. */
async function showCase(
  page: Page,
  address: string,
  shows: string,
): Promise<Locator> {
  const toast = await showToast(
    page,
    addressOf("jade", "light", address),
    shows,
  );
  return toast;
}

/** The box of what `locator` finds, each side in px from the screen's corner, rounded to a tenth. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const sides = node.getBoundingClientRect();
    return {
      bottom: Math.round(sides.bottom * 10) / 10,
      height: Math.round(sides.height * 10) / 10,
      left: Math.round(sides.left * 10) / 10,
      right: Math.round(sides.right * 10) / 10,
      top: Math.round(sides.top * 10) / 10,
      width: Math.round(sides.width * 10) / 10,
    };
  });
  return box;
}

/** The top and the width of each toast of the page, or of the `first` of them, the newest first, in whole px. */
async function stackOf(
  page: Page,
  first = 6,
): Promise<readonly (readonly number[])[]> {
  const stack = await toastsOf(page).evaluateAll((toasts: readonly Element[]) =>
    toasts.map((toast: Element) => {
      const { top, width } = toast.getBoundingClientRect();
      return [Math.round(top), Math.round(width)];
    }),
  );
  return stack.slice(0, first);
}

/** How many toasts of the page stand in a pile. */
async function piledIn(page: Page): Promise<number> {
  const piled = await page.locator("fieldset[data-overlap]").count();
  return piled;
}

/** The button that closes every toast, by its words, which the layout of the site gives it. */
function clearOf(page: Page): Locator {
  return page.getByRole("button", { name: "Clear all" });
}

/** Shows the toasts of the case at `address`, in jade and light, and spreads their pile by the pointer. */
async function spreadCase(
  page: Page,
  address: string,
  shows: string,
): Promise<void> {
  await showCase(page, address, shows);
  await toastsOf(page).first().hover();
  await allStill(page);
  await standsStill(clearOf(page));
}

/**
 * Moves the pointer from the middle of the oldest toast to the middle of
 * the button that closes every toast, a px at a time, and gives how
 * often the toasts were found in a pile on the way.
 */
async function piledOnTheWayToClear(page: Page): Promise<number> {
  const from = await boxOf(toastsOf(page).last());
  const to = await boxOf(clearOf(page));
  const across = to.left + to.width / 2;
  const start = Math.round(from.top + from.height / 2);
  const end = Math.round(to.top + to.height / 2);
  const steps = Math.abs(end - start);
  let piled = 0;
  for (let step = 0; step <= steps; step += 1) {
    // Each px is a place the pointer rests at, in its order.
    // oxlint-disable-next-line no-await-in-loop
    await page.mouse.move(across, start + Math.sign(end - start) * step);
    // oxlint-disable-next-line no-await-in-loop
    piled += await piledIn(page);
  }
  return piled;
}

/** The ink of letters with stacked accents in the font of a line of words, beside the room the line gives them. */
interface Ink {
  /** The room over the baseline, and under it, that the line gives, in px. */
  readonly above: number;
  readonly under: number;
  /** How far the ink reaches over the baseline, and under it, in px. */
  readonly inkAbove: number;
  readonly inkUnder: number;
  /** The padding above and under the line, and the margin under it. */
  readonly room: readonly string[];
}

/** Measures the ink of "ẤỄỖỰ ấễỗự gjpqy" in the font of `line`, and the room its line gives it. */
async function inkOf(line: Readonly<Locator>): Promise<Ink> {
  const measured = await line.evaluate((node: Element) => {
    const style = getComputedStyle(node);
    const room = [style.paddingTop, style.paddingBottom, style.marginBottom];
    const pen = document.createElement("canvas").getContext("2d");
    if (pen === null) {
      const none = Number.NaN;
      return { above: 0, inkAbove: none, inkUnder: none, room, under: 0 };
    }
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const drawn = pen.measureText("ẤỄỖỰ ấễỗự gjpqy");
    const tall = Number(style.lineHeight.replace("px", ""));
    const font = drawn.fontBoundingBoxAscent + drawn.fontBoundingBoxDescent;
    const half = (tall - font) / 2;
    return {
      above: drawn.fontBoundingBoxAscent + half,
      inkAbove: drawn.actualBoundingBoxAscent,
      inkUnder: drawn.actualBoundingBoxDescent,
      room,
      under: drawn.fontBoundingBoxDescent + half,
    };
  });
  return measured;
}

/** The lines that the announcer's region of `politeness` holds. */
async function saidIn(
  page: Page,
  politeness: "assertive" | "polite",
): Promise<readonly string[]> {
  const lines = await page
    .locator(`body > [data-gom-announcer='${politeness}'] > *`)
    .allTextContents();
  return lines;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its box is on popover with an edge in border and a shadow, its words in popover-foreground, and its description in muted-foreground", async ({
      page,
    }: Fixtures) => {
      const toast = await showToast(
        page,
        addressOf(theme, scheme, "toast/warning"),
        "Lưu văn bản",
      );

      await expect(toast).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(toast).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(toast).toHaveCSS(
        "color",
        await colorOf(page, "popover-foreground"),
      );
      await expect(partOf(toast, "description")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await expect(toast).not.toHaveCSS("box-shadow", "none");
      await expect(toast).toHaveCSS("font-family", TYPEFACE);
    });

    for (const [variant, shows, shape, sign] of [
      ["success", "Lưu thay đổi", "success-foreground", "success"],
      ["warning", "Lưu văn bản", "warning-foreground", "warning"],
      ["destructive", "Gửi lời mời", "destructive", "destructive-foreground"],
    ] as const) {
      test(`the mark of ${variant} is a shape in ${shape} with its sign in ${sign}, and the box is the same`, async ({
        page,
      }: Fixtures) => {
        const toast = await showToast(
          page,
          addressOf(theme, scheme, `toast/${variant}`),
          shows,
        );
        const mark = partOf(toast, "mark");

        await expect(mark.locator("path").first()).toHaveCSS(
          "fill",
          await colorOf(page, shape),
        );
        await expect(mark.locator("path").last()).toHaveCSS(
          "stroke",
          await colorOf(page, sign),
        );
        await expect(mark.locator("path").last()).toHaveCSS("fill", "none");
        await expect(toast).toHaveCSS(
          "background-color",
          await colorOf(page, "popover"),
        );
        await expect(toast).toHaveCSS(
          "border-top-color",
          await colorOf(page, "border"),
        );
      });
    }

    test("its action is an outline button, and the button that closes a ghost button, which takes accent under the pointer", async ({
      page,
    }: Fixtures) => {
      const toast = await showToast(
        page,
        addressOf(theme, scheme, "toast/with-action"),
        "Delete the voice",
      );
      const action = toast.getByRole("button", { name: "Undo" });
      const close = toast.getByRole("button", { name: "Close" });

      await expect(action).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(action).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
      await expect(action).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(close).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await expect(close).toHaveCSS("background-color", TRANSPARENT);

      await close.hover();

      await expect(close).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(close).toHaveCSS(
        "color",
        await colorOf(page, "accent-foreground"),
      );
    });

    test("the button that closes every toast is an outline button with a shadow, on the page", async ({
      page,
    }: Fixtures) => {
      await showToast(
        page,
        addressOf(theme, scheme, "toast/two"),
        "Lưu trữ hai lần",
      );
      await toastsOf(page).first().hover();
      const clear = clearOf(page);
      await standsStill(clear);

      await expect(clear).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(clear).toHaveCSS("color", await colorOf(page, "foreground"));
      await expect(clear).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(clear).not.toHaveCSS("box-shadow", "none");
      await expect(clear).toHaveCSS("opacity", "1");

      await clear.hover();

      await expect(clear).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
    });

    for (const [address, shows] of CASES) {
      test(`${address}, shown, is a group with a name in a region with a name, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const toast = await showToast(
          page,
          addressOf(theme, scheme, address),
          shows,
        );

        await expect(toast).toHaveAccessibleName(/./u);
        await expect(placeOf(page)).toHaveCount(1);
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }

    test("a pile that is spread fails no rule of axe", async ({
      page,
    }: Fixtures) => {
      await showToast(
        page,
        addressOf(theme, scheme, "toast/five"),
        "Làm năm việc",
      );
      await toastsOf(page).first().hover();
      await allStill(page);
      await standsStill(clearOf(page));

      expect(await violationsOf(page)).toStrictEqual([]);
    });

    for (const covers of ["dialog", "sheet"]) {
      test(`a toast over a ${covers} fails no rule of axe`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `toast/over-a-${covers}`));
        await press(page, "Mời người nghe");
        await standsStill(page.getByRole("dialog"));
        await press(page, "Gửi lời mời");
        await allStill(page);

        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("the place the toasts stand in", () => {
  test("is in the page before any toast, at the end of it, empty, and takes no press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/saved"));
    const place = placeOf(page);

    await expect(place).toHaveCount(1);
    await expect(place).toBeEmpty();
    await expect(place).toHaveCSS("pointer-events", "none");
    await expect(place).toHaveCSS("position", "fixed");
    await expect(place).toHaveAttribute("aria-live", "off");
    expect(
      await place.evaluate(
        (node: Element) => node === document.body.lastElementChild,
      ),
    ).toBe(true);
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  for (const address of EVERY_KIND) {
    test(`is one on ${address}, drawn by the layout of the site, empty, and fails no rule of axe there`, async ({
      page,
    }: Fixtures) => {
      await open(page, address);

      await expect(page.locator("[data-gom-toaster]")).toHaveCount(1);
      await expect(placeOf(page)).toBeEmpty();
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }

  test("shows a toast once, and reads it once, on the page of every case, where no case draws a Toaster of its own", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light"));
    await press(page, "Sao chép liên kết");
    await allStill(page);

    await expect(page.locator("[data-gom-toaster]")).toHaveCount(1);
    await expect(toastsOf(page).filter({ hasText: "Đã sao chép" })).toHaveCount(
      1,
    );
    expect(await saidIn(page, "polite")).toStrictEqual([
      "Đã sao chép liên kết",
    ]);
  });

  test("shows the toast of an example on the page of the docs, whose examples call toast alone", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/docs/components/toast");
    await page
      .getByRole("button", { exact: true, name: "Save" })
      .first()
      .click();
    const shown = placeOf(page).getByRole("group", { name: "Changes saved" });

    await expect(page.locator("[data-gom-toaster]")).toHaveCount(1);
    await expect(shown).toBeVisible();
    await expect(shown.getByRole("button", { name: "Close" })).toBeVisible();
  });

  test("on a screen 640 px wide or more is at the bottom, at the end, 16 px from each edge, with the newest toast nearest the edge and, spread, each 8 px from the next", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 600, width: 640 });
    await spreadCase(page, "toast/five", "Làm năm việc");
    const [newest, second, third] = await Promise.all(
      [0, 1, 2].map(async (at: number) => {
        const box = await boxOf(toastsOf(page).nth(at));
        return box;
      }),
    );

    await expect(placeOf(page)).toHaveAttribute("data-placement", "bottom-end");
    await expect(partOf(toastsOf(page).first(), "title")).toHaveText(
      "Đã lưu trữ 1 phiên",
    );
    expect([newest?.right, newest?.bottom, newest?.width]).toStrictEqual([
      640 - FROM_EDGE,
      600 - FROM_EDGE,
      360,
    ]);
    expect([
      (newest?.top ?? 0) - (second?.bottom ?? 0),
      (second?.top ?? 0) - (third?.bottom ?? 0),
    ]).toStrictEqual([GAP, GAP]);
  });

  test("on a narrower screen is at the top, and a toast as wide as the screen less 16 px at each side", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 600, width: 639 });
    await spreadCase(page, "toast/two", "Lưu trữ hai lần");
    const newest = await boxOf(toastsOf(page).first());
    const second = await boxOf(toastsOf(page).nth(1));

    await expect(placeOf(page)).toHaveAttribute("data-placement", "top");
    expect([newest.top, newest.left, newest.width]).toStrictEqual([
      FROM_EDGE,
      FROM_EDGE,
      639 - 2 * FROM_EDGE,
    ]);
    expect(second.top - newest.bottom).toBe(GAP);
  });

  test("stands on the layers that a host sets, the toasts and what floats each on its own", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 300, width: 640 });
    await open(page, addressOf("jade", "light", "toast/over-a-dialog"));
    await page.addStyleTag({
      content: ":root { --z-overlay: 500; --z-toast: 600; }",
    });
    await press(page, "Mời người nghe");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    await press(page, "Gửi lời mời");
    await allStill(page);

    await expect(placeOf(page)).toHaveCSS("z-index", "600");
    await expect(dialog.locator("xpath=..")).toHaveCSS("z-index", "500");
  });

  test("is one step over the layer of what floats: a toast is in front of the scrim of a dialog and of the dialog", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 300, width: 640 });
    await open(page, addressOf("jade", "light", "toast/over-a-dialog"));
    await press(page, "Mời người nghe");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    await press(page, "Gửi lời mời");
    await allStill(page);
    const toast = toastsOf(page).first();

    await expect(placeOf(page)).toHaveCSS("z-index", "60");
    await expect(dialog.locator("xpath=..")).toHaveCSS("z-index", "50");
    expect(
      await toast.evaluate((node: Element) => {
        const { height, left, top, width } = node.getBoundingClientRect();
        return [
          [left + 4, top + 4],
          [left + width / 2, top + height / 2],
          [left + width - 4, top + height - 4],
        ].map(([across = 0, down = 0]: readonly number[]) =>
          node.contains(document.elementFromPoint(across, down)),
        );
      }),
    ).toStrictEqual([true, true, true]);
  });
});

test.describe("a toast", () => {
  test("is 360 px wide and 50 px tall with a title alone, with a corner of 12 px, an edge of 1 px, 8 px of room and 16 px at its start", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/neutral", "Sao chép liên kết");
    const box = await boxOf(toast);

    expect([box.width, box.height]).toStrictEqual([360, 50]);
    await expect(toast).toHaveCSS("border-radius", "12px");
    await expect(toast).toHaveCSS("border-top-width", "1px");
    await expect(toast).toHaveCSS("padding", "8px 8px 8px 16px");
    await expect(partOf(toast, "mark")).toHaveCount(0);
  });

  test("sets its title at 14 px on a 20 px line at weight 500, level with the button that closes, and its description at weight 400, 2 px under it", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/warning", "Lưu văn bản");
    const title = partOf(toast, "title");
    const description = partOf(toast, "description");
    const [titled, described, close] = await Promise.all([
      boxOf(title),
      boxOf(description),
      boxOf(partOf(toast, "close-trigger")),
    ]);

    await expect(title).toHaveCSS("font-size", "14px");
    await expect(title).toHaveCSS("line-height", "20px");
    await expect(title).toHaveCSS("font-weight", "500");
    await expect(description).toHaveCSS("font-size", "14px");
    await expect(description).toHaveCSS("font-weight", "400");
    // Each line has 4 px of room above and under it, inside its box.
    expect(described.top + LINE_ROOM - (titled.bottom - LINE_ROOM)).toBe(2);
    expect(titled.top + titled.height / 2).toBe(close.top + close.height / 2);
  });

  test("draws its mark as a shape of 20 px, level with the first line, 12 px before the words", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/warning", "Lưu văn bản");
    const [mark, title, body] = await Promise.all([
      boxOf(partOf(toast, "mark")),
      boxOf(partOf(toast, "title")),
      boxOf(partOf(toast, "body")),
    ]);

    expect([mark.width, mark.height]).toStrictEqual([20, 20]);
    expect(mark.top).toBe(title.top + LINE_ROOM);
    expect(body.left - mark.right).toBe(12);
    await expect(partOf(toast, "mark")).toHaveAttribute("aria-hidden", "true");
  });

  test("draws its action as a button of 32 px at the end of the line of the words, 12 px after them and 12 px before the button that closes, level with it, and that button as one of 32 px with a cross of 16 px, at the top of its end", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/with-action", "Delete the voice");
    const [box, action, words, close, icon] = await Promise.all([
      boxOf(toast),
      boxOf(toast.getByRole("button", { name: "Undo" })),
      boxOf(partOf(toast, "words")),
      boxOf(toast.getByRole("button", { name: "Close" })),
      boxOf(partOf(toast, "icon")),
    ]);

    expect([action.height, action.top]).toStrictEqual([32, close.top]);
    expect([
      action.left - words.right,
      close.left - action.right,
    ]).toStrictEqual([12, 12]);
    expect([close.width, close.height]).toStrictEqual([32, 32]);
    expect([box.right - close.right, close.top - box.top]).toStrictEqual([
      9, 9,
    ]);
    expect([icon.width, icon.height]).toStrictEqual([16, 16]);
    expect(box.height).toBe(72);
  });

  test("never cuts or wraps a longer action, which takes its room from the words", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/long-action", "Chuyển bài");
    const action = toast.getByRole("button", { name: "Mở thư mục Lưu trữ" });
    const [box, sized, close] = await Promise.all([
      boxOf(toast),
      boxOf(action),
      boxOf(partOf(toast, "close-trigger")),
    ]);

    expect([box.height, sized.height]).toStrictEqual([50, 32]);
    expect(close.left - sized.right).toBe(12);
    await expect(action).toHaveCSS("white-space", "nowrap");
    expect(
      await partOf(toast, "title").evaluate(
        (node: Element) => node.scrollWidth > node.clientWidth,
      ),
    ).toBe(true);
  });

  test("cuts words too long for their line with an ellipsis, the title on one line and the description on a second, and shows them whole on the toast that has the pointer on it", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/stacked-accents", "Lưu bản nháp");
    const title = partOf(toast, "title");
    const description = partOf(toast, "description");
    const cut = await Promise.all([
      boxOf(toast),
      boxOf(title),
      boxOf(description),
    ]);

    expect(
      cut.map((box: { readonly height: number }) => box.height),
    ).toStrictEqual([72, 20 + 2 * LINE_ROOM, 20 + 2 * LINE_ROOM]);
    await expect(title).toHaveCSS("text-overflow", "ellipsis");
    await expect(title).toHaveCSS("white-space", "nowrap");
    await expect(description).toHaveCSS("text-overflow", "ellipsis");
    await expect(description).toHaveCSS("white-space", "nowrap");

    await toast.hover();

    await expect(title).toHaveCSS("white-space", "normal");
    await expect(description).toHaveCSS("white-space", "normal");

    const whole = await Promise.all([
      boxOf(toast),
      boxOf(title),
      boxOf(description),
      boxOf(partOf(toast, "words")),
    ]);

    expect(
      whole.map((box: { readonly height: number }) => box.height),
    ).toStrictEqual([132, 40 + 2 * LINE_ROOM, 60 + 2 * LINE_ROOM, 114]);
    expect(whole[0]?.width).toBe(360);

    await page.mouse.move(10, 300);

    await expect(title).toHaveCSS("white-space", "nowrap");
    await expect(toast).toHaveCSS("height", "72px");
  });

  test("shows its words whole with the focus in it, and cut again when the focus has left", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/stacked-accents", "Lưu bản nháp");
    await pressTab(page);

    await expect(toast).toBeFocused();
    await expect(partOf(toast, "title")).toHaveCSS("white-space", "normal");
    await expect(toast).toHaveCSS("height", "132px");

    await pressTab(page);

    await expect(toast.getByRole("button", { name: "Close" })).toBeFocused();
    await expect(partOf(toast, "title")).toHaveCSS("white-space", "normal");

    await pressShiftTab(page);
    await pressShiftTab(page);

    await expect(partOf(toast, "title")).toHaveCSS("white-space", "nowrap");
  });

  test("moves the toasts beyond one that grows as its words show whole, each still 8 px from the next, and the button that closes them all with them", async ({
    page,
  }: Fixtures) => {
    await spreadCase(page, "toast/five", "Làm năm việc");
    const before = await boxOf(clearOf(page));
    await partOf(toastsOf(page).nth(1), "title").hover();

    await expect
      .poll(async () => {
        const stack = await stackOf(page);
        return stack;
      })
      .toStrictEqual([
        [654, 360],
        [556, 360],
        [498, 360],
        [418, 360],
        [360, 360],
      ]);
    await expect
      .poll(async () => {
        const after = await boxOf(clearOf(page));
        return before.top - after.top;
      })
      .toBe(40);
  });

  for (const part of ["title", "description"] as const) {
    test(`cuts no mark of a stacked accent with the ${part}: its line has 4 px of room above and under it, taken back by its margin, which holds the ink of Ấ, Ễ, ỗ and ự`, async ({
      page,
    }: Fixtures) => {
      const toast = await showCase(
        page,
        "toast/stacked-accents",
        "Lưu bản nháp",
      );
      const line = partOf(toast, part);
      const measured = await inkOf(line);

      await expect(line).toHaveCSS("overflow", "hidden");
      await expect(line).toHaveText(/[ẤỄ]/u);
      expect(measured.room).toStrictEqual(["4px", "4px", "-4px"]);
      expect(measured.inkAbove).toBeGreaterThan(measured.above - LINE_ROOM);
      expect(measured.inkAbove).toBeLessThanOrEqual(measured.above + LINE_ROOM);
      expect(measured.inkUnder).toBeLessThanOrEqual(measured.under + LINE_ROOM);
    });
  }

  test("on a phone is at the top, 288 px wide, with its action under the words, 8 px from them, where they start, each button 44 px, and 62 px tall at least @coarse", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/with-action", "Delete the voice");
    const [box, action, close, body, words] = await Promise.all([
      boxOf(toast),
      boxOf(toast.getByRole("button", { name: "Undo" })),
      boxOf(toast.getByRole("button", { name: "Close" })),
      boxOf(partOf(toast, "body")),
      boxOf(partOf(toast, "words")),
    ]);

    expect([box.top, box.left, box.width]).toStrictEqual([16, 16, 288]);
    expect(action.height).toBe(44);
    expect(action.width).toBeGreaterThanOrEqual(44);
    expect([action.top - words.bottom, action.left]).toStrictEqual([
      8,
      words.left,
    ]);
    expect([close.width, close.height]).toStrictEqual([44, 44]);
    expect(body.width).toBe(206);
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });

  test("on a phone shows its words whole at a tap on it, and cut again at a tap beside it @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/stacked-accents"));
    await page.getByRole("button", { name: "Lưu bản nháp" }).tap();
    await allStill(page);
    const toast = toastsOf(page).first();
    const title = partOf(toast, "title");

    await expect(title).toHaveCSS("white-space", "nowrap");
    await expect(toast).toHaveCSS("height", "84px");

    await title.tap();

    await expect(title).toHaveCSS("white-space", "normal");
    await expect(toast).toHaveCSS("height", "184px");
    await expect(toast).toHaveCSS("outline-style", "none");

    await page.touchscreen.tap(160, 600);

    await expect(title).toHaveCSS("white-space", "nowrap");
  });

  test("on a phone, with a title alone and a mark, is 62 px tall, its words 174 px wide and level with the button that closes @coarse", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/success", "Lưu thay đổi");
    const [box, body, title, close, mark] = await Promise.all([
      boxOf(toast),
      boxOf(partOf(toast, "body")),
      boxOf(partOf(toast, "title")),
      boxOf(partOf(toast, "close-trigger")),
      boxOf(partOf(toast, "mark")),
    ]);

    expect([box.height, body.width]).toStrictEqual([62, 174]);
    expect(title.top + title.height / 2).toBe(close.top + close.height / 2);
    expect(mark.top).toBe(title.top + LINE_ROOM);
  });

  test("leaves the focus on the button that was pressed, and is read once, politely, or at once when it is a failure", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/warned"));
    // By the keyboard, so that the button has the focus in every engine:
    // Safari on a Mac gives a button that the pointer presses none.
    await page.getByRole("button", { name: "Save" }).press("Enter");
    await allStill(page);

    await expect(page.getByRole("button", { name: "Save" })).toBeFocused();
    expect([
      await saidIn(page, "polite"),
      await saidIn(page, "assertive"),
    ]).toStrictEqual([
      ["Saved, with 2 lines cut\nTwo lines were longer than 500 characters."],
      [],
    ]);

    await showCase(page, "toast/failed", "Send the invitation");

    expect([
      await saidIn(page, "polite"),
      await saidIn(page, "assertive"),
    ]).toStrictEqual([
      [],
      ["Could not send the invitation\nCheck your connection and try again."],
    ]);
    await expect(toastsOf(page).first()).not.toHaveAttribute("aria-live");
    await expect(toastsOf(page).first()).not.toHaveRole("status");
  });

  test("is read under an open dialog, whose page the announcer's regions are no part of, and a press on it leaves the dialog open", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/over-a-dialog"));
    await press(page, "Mời người nghe");
    await standsStill(page.getByRole("dialog"));
    await press(page, "Gửi lời mời");
    await allStill(page);

    await expect(page.locator("main")).toHaveAttribute("aria-hidden", "true");
    expect(await saidIn(page, "assertive")).toStrictEqual([
      "Không gửi được lời mời\nHãy kiểm tra kết nối rồi thử lại.",
    ]);
    expect(
      await page
        .locator("[data-gom-announcer], [data-gom-toaster]")
        .evaluateAll(
          (kept: readonly Element[]) =>
            kept.filter(
              (one: Element) =>
                one.closest("[aria-hidden='true'], [inert]") !== null,
            ).length,
        ),
    ).toBe(0);

    await toastsOf(page).getByRole("button", { name: "Close" }).click();

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

/** How far the clock jumps when it is stopped, in ms: past what passed while the page opened. */
const JUMP_MS = 1000;

/**
 * Opens the page at `address` on a clock that the test alone moves, with
 * `runFor`: no time passes while the test presses and points, however
 * busy the machine is. A transition is not on that clock: a toast still
 * slides in in real time, so a test whose outcome its motion decides
 * waits for `allStill` first.
 */
async function openOnAStoppedClock(page: Page, address: string): Promise<void> {
  await page.clock.install();
  await open(page, address);
  const now = await page.evaluate(() => Date.now());
  await page.clock.pauseAt(now + JUMP_MS);
}

test.describe("the time of a toast", () => {
  test("lets it leave after 6 seconds, and takes it out of the page", async ({
    page,
  }: Fixtures) => {
    await openOnAStoppedClock(page, addressOf("jade", "light", "toast/saved"));
    await press(page, "Save");
    await page.clock.runFor(STAYS_MS - 200);

    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");

    await page.clock.runFor(400);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(0);
  });

  test("stops while the pointer is on the toast, and goes on with what was left when it has gone", async ({
    page,
  }: Fixtures) => {
    await openOnAStoppedClock(page, addressOf("jade", "light", "toast/saved"));
    await press(page, "Save");
    await page.clock.runFor(4000);
    // Ark UI holds back the pointer's leave from a toast that still slides
    // in, until a frame after it has stopped, and on this clock a frame
    // comes only when the test runs it.
    await allStill(page);
    await toastsOf(page).hover();
    await page.clock.runFor(STAYS_MS * 3);

    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");
    await expect(toastsOf(page)).toHaveAttribute("data-paused", "");

    await page.mouse.move(0, 0);
    await page.clock.runFor(1700);

    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");

    await page.clock.runFor(600);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(0);
  });

  for (const [address, shows] of [
    ["toast/warning", "Lưu văn bản"],
    ["toast/destructive", "Gửi lời mời"],
    ["toast/with-action", "Delete the voice"],
  ] as const) {
    test(`does not run for ${address}, which stays until it is closed`, async ({
      page,
    }: Fixtures) => {
      await openOnAStoppedClock(page, addressOf("jade", "light", address));
      await press(page, shows);
      await page.clock.runFor(STAYS_MS * 20);

      await expect(toastsOf(page)).toHaveAttribute("data-state", "open");
    });
  }

  test("starts again for a toast that takes the place of one by its id, which shows once and is read again", async ({
    page,
  }: Fixtures) => {
    await openOnAStoppedClock(
      page,
      addressOf("jade", "light", "toast/one-for-one"),
    );
    await press(page, "Copy the link");
    await page.clock.runFor(4000);
    await press(page, "Copy the link");
    await page.clock.runFor(100);

    expect(await saidIn(page, "polite")).toStrictEqual([
      "Link copied",
      "Link copied",
    ]);

    await page.clock.runFor(STAYS_MS - 300);

    await expect(toastsOf(page)).toHaveCount(1);
    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");

    await page.clock.runFor(400);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(0);
  });

  test("runs for a toast that takes the place of one that stayed, and no longer for one that takes the place of one that left by itself", async ({
    page,
  }: Fixtures) => {
    await openOnAStoppedClock(
      page,
      addressOf("jade", "light", "toast/replaced"),
    );
    await press(page, "Tải tệp lên");
    await page.clock.runFor(STAYS_MS * 2);
    await press(page, "Thử lại");
    await page.clock.runFor(STAYS_MS - 200);

    await expect(toastsOf(page)).toHaveText("Đã tải tệp lên");
    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");

    await page.clock.runFor(400);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(0);

    await press(page, "Thử lại");
    await page.clock.runFor(1000);
    await press(page, "Tải tệp lên");
    await page.clock.runFor(STAYS_MS * 2);

    await expect(toastsOf(page)).toHaveText("Không tải được tệp lên");
    await expect(toastsOf(page)).toHaveAttribute("data-state", "open");
  });

  test("closes it at a press of the button that closes, and of its action, which does what it says", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/with-action", "Delete the voice");
    const opener = page.getByRole("button", { name: "Delete the voice" });

    await expect(opener).toBeDisabled();

    await toast.getByRole("button", { name: "Undo" }).click();

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(opener).toBeEnabled();

    await opener.click();
    // A button that still slides in moves from under the pointer between
    // its press and its release, which is then no click on it.
    await allStill(page);
    await toastsOf(page).getByRole("button", { name: "Close" }).click();

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(opener).toBeDisabled();
  });

  test("ends when the app closes the toast by its id", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/one-for-one", "Copy the link");
    await press(page, "Close it");

    await expect(toastsOf(page)).toHaveCount(0);
  });
});

test.describe("more than one toast", () => {
  test("two stand in a pile: the newest whole, and the edge of the one behind it, 8 px farther from the edge of the screen and 5% smaller, as tall as the front one, its words not drawn", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/two", "Lưu trữ hai lần");
    const toasts = toastsOf(page);

    expect(await piledIn(page)).toBe(2);
    await expect(partOf(toasts.first(), "title")).toHaveText(
      "Đã lưu trữ 1 phiên",
    );
    expect(await stackOf(page)).toStrictEqual([
      [654, 360],
      [647, 342],
    ]);
    await expect(toasts.nth(1)).toHaveCSS("scale", "0.95");
    await expect(toasts.nth(1)).toHaveCSS("height", "50px");
    await expect(toasts.nth(1)).toHaveCSS("opacity", "1");
    await expect(partOf(toasts.first(), "body")).toHaveCSS("opacity", "1");
    await expect(partOf(toasts.nth(1), "body")).toHaveCSS("opacity", "0");
    await expect(partOf(toasts.nth(1), "close-trigger")).toHaveCSS(
      "opacity",
      "0",
    );
  });

  test("five stand in a pile: the newest whole, the two behind it 8 px farther each and 5% smaller, as tall as the front one, their words not drawn, and the rest not seen", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/five", "Làm năm việc");
    const toasts = toastsOf(page);

    expect(await piledIn(page)).toBe(5);
    expect(await stackOf(page, 3)).toStrictEqual([
      [654, 360],
      [647, 342],
      [641, 324],
    ]);
    await expect(toasts.nth(1)).toHaveCSS("scale", "0.95");
    await expect(toasts.nth(2)).toHaveCSS("scale", "0.9");
    await expect(toasts.nth(3)).toHaveCSS("height", "50px");
    await expect(partOf(toasts.nth(2), "body")).toHaveCSS("opacity", "0");
    await expect(partOf(toasts.nth(2), "mark")).toHaveCSS("opacity", "0");
    await expect(toasts.nth(2)).toHaveCSS("opacity", "1");
    await expect(toasts.nth(3)).toHaveCSS("opacity", "0");
    await expect(toasts.nth(4)).toHaveCSS("opacity", "0");
  });

  test("the pile spreads under the pointer to every toast whole, each as tall as its words and 8 px from the next, and closes up when the pointer has left", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/five", "Làm năm việc");
    await toastsOf(page).first().hover();
    await allStill(page);

    expect(await piledIn(page)).toBe(0);
    expect(await stackOf(page)).toStrictEqual([
      [654, 360],
      [596, 360],
      [538, 360],
      [458, 360],
      [400, 360],
    ]);
    await expect(toastsOf(page).nth(3)).toHaveCSS("height", "72px");
    await expect(partOf(toastsOf(page).nth(4), "body")).toHaveCSS(
      "opacity",
      "1",
    );

    await page.mouse.move(10, 300);
    await allStill(page);

    expect(await piledIn(page)).toBe(5);
    expect(await stackOf(page, 2)).toStrictEqual([
      [654, 360],
      [647, 342],
    ]);
  });

  test("the pile spreads when Tab moves the focus into it, and closes up when the focus has left", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/two", "Lưu trữ hai lần");
    await pressTab(page);
    await allStill(page);

    await expect(toastsOf(page).first()).toBeFocused();
    expect(await piledIn(page)).toBe(0);
    expect(await stackOf(page)).toStrictEqual([
      [654, 360],
      [596, 360],
    ]);
    await expect(toastsOf(page).nth(1)).toHaveCSS("opacity", "1");

    await pressShiftTab(page);
    await allStill(page);

    await expect(
      page.getByRole("button", { name: "Lưu trữ hai lần" }),
    ).toBeFocused();
    expect(await piledIn(page)).toBe(2);
  });

  test("the pile spreads at Alt+T, which moves the focus to the place the toasts stand in: each toast then shows the ring", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/five"));
    await pressTab(page);
    await page.keyboard.press("Enter");
    await allStill(page);
    await page.keyboard.press("Alt+t");
    await allStill(page);

    await expect(placeOf(page)).toBeFocused();
    expect(await piledIn(page)).toBe(0);
    await expect(placeOf(page)).toHaveCSS("outline-style", "none");
    await expect(toastsOf(page).nth(0)).toHaveCSS("outline-width", "2px");
    await expect(toastsOf(page).nth(0)).toHaveCSS("outline-offset", "2px");
    await expect(toastsOf(page).nth(0)).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );
    await expect(toastsOf(page).nth(4)).toHaveCSS("outline-width", "2px");
    await expect(toastsOf(page).nth(4)).toHaveCSS("outline-offset", "2px");
    await expect(toastsOf(page).nth(4)).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );
    await expect(clearOf(page)).toHaveCSS("outline-style", "none");
  });

  test("after a press of the pointer, Alt+T still shows the ring on each toast", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/five"));
    await press(page, "Làm năm việc");
    await allStill(page);
    await page.mouse.move(0, 0);
    await page.keyboard.press("Alt+t");
    await allStill(page);

    await expect(placeOf(page)).toBeFocused();
    await expect(toastsOf(page).nth(0)).toHaveCSS("outline-style", "solid");
    await expect(toastsOf(page).nth(0)).toHaveCSS("outline-width", "2px");
    await expect(toastsOf(page).nth(4)).toHaveCSS("outline-style", "solid");
  });

  test("a second toast makes a pile at once, and when one is left it stands whole, alone", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/pile", "Upload a file");

    expect(await stackOf(page)).toStrictEqual([[654, 360]]);

    await press(page, "Upload a file");
    await allStill(page);

    expect(await stackOf(page)).toStrictEqual([
      [654, 360],
      [647, 342],
    ]);

    await toastsOf(page).first().hover();
    await toastsOf(page).first().getByRole("button", { name: "Close" }).click();

    await expect(toastsOf(page)).toHaveCount(1);

    await page.mouse.move(10, 300);
    await allStill(page);

    expect(await stackOf(page)).toStrictEqual([[654, 360]]);
    await expect(clearOf(page)).toHaveCount(0);
  });

  test("six are open at most, and another waits until one leaves", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/pile", "Upload a file");
    await press(page, "Upload a file", 7);
    await allStill(page);

    await expect(toastsOf(page)).toHaveCount(6);
    await expect(toastsOf(page).first()).toHaveText("File 6 uploaded");
    expect(await saidIn(page, "polite")).toHaveLength(6);

    await toastsOf(page).first().hover();
    await toastsOf(page).first().getByRole("button", { name: "Close" }).click();

    await expect(toastsOf(page).first()).toHaveText("File 7 uploaded");
    await expect(toastsOf(page)).toHaveCount(6);
    expect(await saidIn(page, "polite")).toHaveLength(7);
  });

  test("on a phone the pile hangs from the top, and spreads at a tap on it and closes up at a tap beside it @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/five"));
    await page.getByRole("button", { name: "Làm năm việc" }).tap();
    await allStill(page);

    expect(await piledIn(page)).toBe(5);
    expect(await stackOf(page, 3)).toStrictEqual([
      [16, 288],
      [27, 274],
      [38, 259],
    ]);
    await expect(toastsOf(page).nth(1)).toHaveCSS("height", "114px");

    await page.touchscreen.tap(120, 40);
    await allStill(page);

    expect(await piledIn(page)).toBe(0);
    expect(await stackOf(page)).toStrictEqual([
      [16, 288],
      [138, 288],
      [260, 288],
      [330, 288],
      [422, 288],
    ]);

    await page.touchscreen.tap(160, 600);
    await allStill(page);

    expect(await piledIn(page)).toBe(5);
  });
});

test.describe("the button that closes every toast", () => {
  test("is not drawn for one toast", async ({ page }: Fixtures) => {
    const toast = await showCase(page, "toast/neutral", "Sao chép liên kết");
    await toast.hover();

    await expect(toast.getByRole("button", { name: "Close" })).toBeVisible();
    await expect(clearOf(page)).toHaveCount(0);
  });

  test("is in the place the toasts stand in and in no toast, not seen and out of the pointer's reach while they stand in a pile, and seen once the pile is spread", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/two", "Lưu trữ hai lần");
    const clear = clearOf(page);

    await expect(placeOf(page).locator("> button")).toHaveCount(1);
    await expect(clear).toHaveAttribute("data-part", "clear-trigger");
    await expect(clear).toHaveCSS("opacity", "0");
    await expect(clear).toHaveCSS("pointer-events", "none");

    await toastsOf(page).first().hover();

    await expect(clear).toHaveCSS("opacity", "1");
    await expect(clear).toHaveCSS("pointer-events", "auto");

    await page.mouse.move(10, 300);

    await expect(clear).toHaveCSS("opacity", "0");
    await expect(clear).toHaveCSS("pointer-events", "none");
  });

  test("on a wide screen stands above the pile, beyond the oldest toast, 8 px from it, at the end, 32 px tall, its words on one line", async ({
    page,
  }: Fixtures) => {
    await spreadCase(page, "toast/five", "Làm năm việc");
    const [oldest, clear] = await Promise.all([
      boxOf(toastsOf(page).last()),
      boxOf(clearOf(page)),
    ]);

    expect([
      oldest.top - clear.bottom,
      clear.right,
      clear.height,
    ]).toStrictEqual([GAP, oldest.right, 32]);
    await expect(clearOf(page)).toHaveCSS("white-space", "nowrap");
    await expect(clearOf(page)).toHaveCSS("font-weight", "500");
    await expect(clearOf(page)).toHaveCSS("border-radius", "8px");
  });

  test("on a narrow screen stands under the pile, beyond the oldest toast, 8 px from it, at the end", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 720, width: 600 });
    await spreadCase(page, "toast/five", "Làm năm việc");
    const [oldest, clear] = await Promise.all([
      boxOf(toastsOf(page).last()),
      boxOf(clearOf(page)),
    ]);

    expect([
      clear.top - oldest.bottom,
      clear.right,
      clear.height,
    ]).toStrictEqual([GAP, oldest.right, 32]);
  });

  for (const [edge, width, nearest] of [
    ["bottom", 1280, 31],
    ["top", 600, 1],
  ] as const) {
    test(`keeps the pile spread while the pointer goes to it from the oldest toast, over the 8 px between them, with the toasts at the ${edge}, and takes a press on its edge nearest that toast`, async ({
      page,
    }: Fixtures) => {
      await page.setViewportSize({ height: 720, width });
      await spreadCase(page, "toast/five", "Làm năm việc");

      expect(await piledOnTheWayToClear(page)).toBe(0);
      await expect(clearOf(page)).toHaveCSS("opacity", "1");

      const clear = await boxOf(clearOf(page));
      await page.mouse.click(clear.left + clear.width / 2, clear.top + nearest);

      await expect(toastsOf(page)).toHaveCount(0);
    });
  }

  test("closes every toast that shows at a press, a failure and one with an action too, and is gone with them", async ({
    page,
  }: Fixtures) => {
    await spreadCase(page, "toast/five", "Làm năm việc");
    await clearOf(page).click();

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(clearOf(page)).toHaveCount(0);
    await expect(placeOf(page)).toBeEmpty();
  });

  test("leaves the toasts that wait, which then show, are read, and leave by their time", async ({
    page,
  }: Fixtures) => {
    await openOnAStoppedClock(page, addressOf("jade", "light", "toast/pile"));
    await press(page, "Upload a file", 8);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(6);

    await toastsOf(page).first().hover();
    await page.clock.runFor(400);
    await allStill(page);
    await clearOf(page).click();
    await page.clock.runFor(400);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(2);
    await expect(toastsOf(page).first()).toHaveText("File 8 uploaded");
    expect(await saidIn(page, "polite")).toHaveLength(8);

    await toastsOf(page).first().hover();
    await page.clock.runFor(STAYS_MS * 2);

    await expect(toastsOf(page)).toHaveCount(2);

    await page.mouse.move(10, 300);
    await page.clock.runFor(STAYS_MS - 200);

    await expect(toastsOf(page).first()).toHaveAttribute("data-state", "open");

    await page.clock.runFor(400);
    await page.clock.runFor(400);

    await expect(toastsOf(page)).toHaveCount(0);
  });

  test("is the last stop of Tab in the toasts, with the ring 2 px from its edge, and Enter on it closes them and sends the focus back to where it was before it came into the toasts", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/two"));
    const opener = page.getByRole("button", { name: "Lưu trữ hai lần" });
    await pressTab(page);
    await page.keyboard.press("Enter");
    await allStill(page);
    await toastsOf(page).last().getByRole("button", { name: "Close" }).focus();
    await pressTab(page);
    const clear = clearOf(page);

    await expect(clear).toBeFocused();
    expect(await piledIn(page)).toBe(0);
    await expect(clear).toHaveCSS("outline-width", "2px");
    await expect(clear).toHaveCSS("outline-offset", "2px");
    await expect(clear).toHaveCSS("outline-color", await colorOf(page, "ring"));

    await page.keyboard.press("Enter");

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(opener).toBeFocused();
  });

  test("Enter on it sends the focus back also while the pointer is on the toasts", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/two"));
    const opener = page.getByRole("button", { name: "Lưu trữ hai lần" });
    await pressTab(page);
    await page.keyboard.press("Enter");
    await allStill(page);
    await toastsOf(page).first().hover();
    await pressTab(page);
    await toastsOf(page).last().getByRole("button", { name: "Close" }).focus();
    await pressTab(page);

    await expect(clearOf(page)).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(opener).toBeFocused();
  });

  test("Space on it closes the toasts too", async ({ page }: Fixtures) => {
    await showCase(page, "toast/two", "Lưu trữ hai lần");
    await page.keyboard.press("Alt+t");
    await clearOf(page).focus();
    await page.keyboard.press("Space");

    await expect(toastsOf(page)).toHaveCount(0);
  });

  test("on a phone stands under the oldest toast of a pile that a tap spread, 44 px tall, at the end, and a tap on it closes the toasts @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/five"));
    await page.getByRole("button", { name: "Làm năm việc" }).tap();
    await allStill(page);
    await page.touchscreen.tap(120, 40);
    await allStill(page);
    await standsStill(clearOf(page));
    const [oldest, clear] = await Promise.all([
      boxOf(toastsOf(page).last()),
      boxOf(clearOf(page)),
    ]);

    expect([
      clear.top - oldest.bottom,
      clear.right,
      clear.height,
    ]).toStrictEqual([GAP, 320 - FROM_EDGE, 44]);
    expect(clear.width).toBeGreaterThanOrEqual(44);
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);

    await clearOf(page).tap();

    await expect(toastsOf(page)).toHaveCount(0);
  });
});

test.describe("the keyboard", () => {
  test("Tab moves from the last control of the page to the newest toast, with the ring 2 px from its edge, then to its action and to the button that closes it", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/with-action", "Delete the voice");
    await page.getByRole("button", { name: "Delete the voice" }).focus();
    await pressTab(page);

    await expect(toast).toBeFocused();
    await expect(toast).toHaveCSS("outline-width", "2px");
    await expect(toast).toHaveCSS("outline-offset", "2px");
    await expect(toast).toHaveCSS("outline-color", await colorOf(page, "ring"));

    await pressTab(page);

    await expect(toast.getByRole("button", { name: "Undo" })).toBeFocused();

    await pressTab(page);

    await expect(toast.getByRole("button", { name: "Close" })).toBeFocused();
  });

  for (const key of ["Enter", "Space"] as const) {
    test(`${key} on the action does it and closes the toast, and on the button that closes, closes the toast`, async ({
      page,
    }: Fixtures) => {
      const toast = await showCase(
        page,
        "toast/with-action",
        "Delete the voice",
      );
      const opener = page.getByRole("button", { name: "Delete the voice" });
      await toast.getByRole("button", { name: "Undo" }).focus();
      await page.keyboard.press(key);

      await expect(toastsOf(page)).toHaveCount(0);
      await expect(opener).toBeEnabled();

      await opener.click();
      await toastsOf(page).getByRole("button", { name: "Close" }).focus();
      await page.keyboard.press(key);

      await expect(toastsOf(page)).toHaveCount(0);
    });
  }

  test("Escape closes the toast that has the focus, which goes to the next toast, and from the last one back to where it came from; elsewhere it closes none", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/two"));
    await pressTab(page);
    await page.keyboard.press("Enter");
    await allStill(page);
    await page.keyboard.press("Escape");

    await expect(toastsOf(page)).toHaveCount(2);

    await pressTab(page);

    await expect(toastsOf(page).first()).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(toastsOf(page)).toHaveCount(1);
    await expect(toastsOf(page).first()).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(toastsOf(page)).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Lưu trữ hai lần" }),
    ).toBeFocused();
  });

  test("reaches no toast while a dialog is open, which holds the focus, by Tab or by Alt+T, and reaches it once the dialog has closed", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "toast/over-a-dialog"));
    await press(page, "Mời người nghe");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    await press(page, "Gửi lời mời");
    await allStill(page);
    await page.keyboard.press("Alt+t");
    await pressTab(page);
    await pressTab(page);

    expect(
      await dialog.evaluate((node: Element) =>
        node.contains(document.activeElement),
      ),
    ).toBe(true);
    expect(await focusOf(page)).not.toBe("Notifications");

    await page.keyboard.press("Escape");

    await expect(dialog).toHaveCount(0);
    await expect(toastsOf(page)).toHaveCount(1);

    await page.keyboard.press("Alt+t");

    await expect(placeOf(page)).toBeFocused();
  });
});

test.describe("what moves", () => {
  test("is where a toast stands, its size and its opacity, over 200 ms as it comes and 140 ms as it leaves, and never its height", async ({
    page,
  }: Fixtures) => {
    const toast = await showCase(page, "toast/warning", "Lưu văn bản");

    await expect(toast).toHaveCSS(
      "transition-property",
      "translate, scale, opacity",
    );
    await expect(toast).toHaveCSS("transition-duration", "0.2s, 0.2s, 0.2s");
    await expect(toast).toHaveCSS(
      "transition-timing-function",
      /^cubic-bezier\(0\.32, 0\.72, 0, 1\)/u,
    );
    await expect(partOf(toast, "body")).toHaveCSS(
      "transition-property",
      "opacity",
    );
    await expect(toast).toHaveCSS("height", "72px");

    await toast.hover();
    await toast.getByRole("button", { name: "Close" }).click();

    await expect(toast).toHaveAttribute("data-state", "closed");
    await expect(toast).toHaveCSS("transition-property", "translate, opacity");
    await expect(toast).toHaveCSS("transition-duration", "0.14s, 0.14s");
    await expect(toastsOf(page)).toHaveCount(0);
  });

  test("with reduced motion a toast appears at once, a pile spreads at once, and a toast still leaves the page", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const toast = await showCase(page, "toast/five", "Làm năm việc");

    await expect(toast).toHaveCSS("transition-duration", NO_TIME);
    await expect(partOf(toast, "body")).toHaveCSS(
      "transition-duration",
      NO_TIME,
    );
    await expect(clearOf(page)).toHaveCSS("transition-duration", NO_TIME);

    await toast.hover();
    await toast.getByRole("button", { name: "Close" }).click();

    await expect(toastsOf(page)).toHaveCount(4);
  });
});

test.describe("what moves of the button that closes every toast", () => {
  test("is where it stands and its opacity, over the 200 ms of the toasts, beside the colors and the press of a button, and never its size", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "toast/two", "Lưu trữ hai lần");
    const clear = clearOf(page);

    await expect(clear).toHaveCSS(
      "transition-property",
      "color, background-color, border-color, scale, opacity, translate",
    );
    await expect(clear).toHaveCSS(
      "transition-duration",
      "0.15s, 0.15s, 0.15s, 0.12s, 0.2s, 0.2s",
    );
  });
});

test.describe("in forced colors", () => {
  test("the box and its buttons are drawn by their edges, and the mark in the color of the words with its sign in that of the box", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    const toast = await showCase(page, "toast/with-action", "Delete the voice");
    const close = toast.getByRole("button", { name: "Close" });

    await expect(toast).toHaveCSS("border-top-width", "1px");
    await expect(toast).toHaveCSS("border-top-style", "solid");
    await expect(toast).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(toast.getByRole("button", { name: "Undo" })).toHaveCSS(
      "border-top-width",
      "1px",
    );
    await expect(close).toHaveCSS("border-top-width", "1px");
    await expect(close).toHaveCSS("border-top-style", "solid");

    await spreadCase(page, "toast/two", "Lưu trữ hai lần");

    await expect(clearOf(page)).toHaveCSS("border-top-width", "1px");
    await expect(clearOf(page)).toHaveCSS("border-top-style", "solid");
    await expect(clearOf(page)).not.toHaveCSS("border-top-color", TRANSPARENT);

    const failed = await showCase(page, "toast/destructive", "Gửi lời mời");
    const words = await failed.evaluate(
      (node: Element) => getComputedStyle(node).color,
    );
    const ground = await failed.evaluate(
      (node: Element) => getComputedStyle(node).backgroundColor,
    );
    const mark = partOf(failed, "mark").locator("path");

    await expect(mark.first()).toHaveCSS("fill", words);
    await expect(mark.last()).toHaveCSS("stroke", ground);
  });
});
