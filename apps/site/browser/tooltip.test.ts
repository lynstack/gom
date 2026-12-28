/**
 * The contract of Tooltip, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it. A tooltip shows by
 * the keyboard or by the pointer, so a test moves to the control of a
 * case.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  TYPEFACE,
  forceColors,
  pressGivesFocus,
  pressTab,
} from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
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

/** How far the box is from its control, in px. */
const AWAY = 10;

/** How near the edge of the screen the box may come, in px. */
const FROM_EDGE = 8;

/** The box of what `locator` finds, each side in px from the screen's corner. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly middle: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return {
      bottom,
      height,
      left,
      middle: left + width / 2,
      right,
      top,
      width,
    };
  });
  return box;
}

/**
 * Gives the page of a case room above and beside what it draws, as a
 * page of an app has: a case alone starts at the corner of the screen,
 * where a tooltip has no room above its control.
 */
async function giveRoomAbove(page: Page): Promise<void> {
  await page.addStyleTag({ content: "main { padding: 120px 160px 0 }" });
}

/**
 * Opens the page of the case at `address`, with room above it, moves to
 * its first control by the keyboard, and gives the tooltip once it has
 * appeared.
 */
async function showByKeyboard(page: Page, address: string): Promise<Locator> {
  await open(page, address);
  await giveRoomAbove(page);
  await pressTab(page);
  const tooltip = page.getByRole("tooltip");
  await standsStill(tooltip);
  return tooltip;
}

/** The same in jade and light, for what no theme changes. */
async function showCase(page: Page, name: string): Promise<Locator> {
  const tooltip = await showByKeyboard(
    page,
    addressOf("jade", "light", `tooltip/${name}`),
  );
  return tooltip;
}

/** The arrow of `tooltip`: the square that Ark UI turns on its corner. */
function arrowOf(tooltip: Readonly<Locator>): Locator {
  return tooltip.locator("[data-part='arrow']");
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its box is in foreground with background as its text, 12 px on an 18 px line at weight 500, with a corner of 6 px and no shadow", async ({
      page,
    }: Fixtures) => {
      const tooltip = await showByKeyboard(
        page,
        addressOf(theme, scheme, "tooltip/description"),
      );

      await expect(tooltip).toHaveCSS(
        "background-color",
        await colorOf(page, "foreground"),
      );
      await expect(tooltip).toHaveCSS(
        "color",
        await colorOf(page, "background"),
      );
      await expect(tooltip).toHaveCSS("font-size", "12px");
      await expect(tooltip).toHaveCSS("line-height", "18px");
      await expect(tooltip).toHaveCSS("font-weight", "500");
      await expect(tooltip).toHaveCSS("font-family", TYPEFACE);
      await expect(tooltip).toHaveCSS("border-top-left-radius", "6px");
      await expect(tooltip).toHaveCSS("box-shadow", "none");
    });

    test("its arrow is in the fill of the box", async ({ page }: Fixtures) => {
      const tooltip = await showByKeyboard(
        page,
        addressOf(theme, scheme, "tooltip/description"),
      );

      await expect(arrowOf(tooltip).locator("div")).toHaveCSS(
        "background-color",
        await colorOf(page, "foreground"),
      );
    });

    test("shown, it fails no rule of axe", async ({ page }: Fixtures) => {
      await showByKeyboard(
        page,
        addressOf(theme, scheme, "tooltip/description"),
      );

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  });
}

test.describe("by the keyboard", () => {
  test("Tab moves to the control, which the tooltip then describes, and the focus stays on the control", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "description");
    const control = page.getByRole("button", { name: "Publish" });

    await expect(tooltip).toHaveText("Everyone with the link can read it");
    await expect(control).toBeFocused();
    await expect(control).toHaveAttribute(
      "aria-describedby",
      (await tooltip.getAttribute("id")) ?? "",
    );
    await expect(control).toHaveAccessibleDescription(
      "Everyone with the link can read it",
    );
  });

  test("Escape hides it, and it leaves the page: the focus stays on the control", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "tooltip/description"));
    const atRest = await drawnInBody(page).count();
    await pressTab(page);
    await standsStill(page.getByRole("tooltip"));

    await page.keyboard.press("Escape");

    await expect(drawnInBody(page)).toHaveCount(atRest);
    await expect(page.getByRole("button", { name: "Publish" })).toBeFocused();
  });

  test("Tab to the next control hides it, and shows that control's own", async ({
    page,
  }: Fixtures) => {
    await showCase(page, "description");

    await pressTab(page);

    await expect(
      page.getByRole("tooltip", { name: "Only you can see a draft" }),
    ).toBeVisible();
    await expect(page.getByRole("tooltip")).toHaveCount(1);
  });

  test("a link in a line of text has its tooltip too", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "on-a-link");

    await expect(page.getByRole("link", { name: "the plans" })).toBeFocused();
    await expect(tooltip).toHaveText("Opens the page of prices");
  });

  test("a busy button, which keeps the focus, has its tooltip", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "busy");

    await expect(
      page.getByRole("button", { name: "Đang xuất bản…" }),
    ).toBeFocused();
    await expect(tooltip).toHaveText("Ai có đường dẫn đều đọc được");
  });
});

test.describe("by the pointer", () => {
  test("it shows once the pointer rests on the control, and leaves the page once the pointer has left", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "tooltip/description"));
    const atRest = await drawnInBody(page).count();

    await page.getByRole("button", { name: "Publish" }).hover();

    await expect(page.getByRole("tooltip")).toHaveText(
      "Everyone with the link can read it",
    );

    await page.mouse.move(0, 0);

    await expect(drawnInBody(page)).toHaveCount(atRest);
  });

  test("it stays while the pointer is on the box itself, across the room between the two", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "tooltip/description"));
    await giveRoomAbove(page);
    await page.getByRole("button", { name: "Publish" }).hover();
    await page.clock.runFor(500);
    const tooltip = page.getByRole("tooltip");
    await expect(tooltip).toBeVisible();

    await tooltip.hover();
    await page.clock.runFor(2000);

    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveAttribute("data-state", "open");
  });

  test("from one control to the next, the next tooltip shows at once, with no fade", async ({
    page,
  }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "tooltip/description"));
    await giveRoomAbove(page);
    await page.getByRole("button", { name: "Publish" }).hover();
    await page.clock.runFor(500);
    await expect(page.getByRole("tooltip")).toBeVisible();

    await page.getByRole("button", { name: "Save the draft" }).hover();
    const next = page.getByRole("tooltip", {
      name: "Only you can see a draft",
    });

    await expect(next).toBeVisible();
    await expect(next).toHaveCSS("animation-name", "none");
  });

  test("a press on the control hides it", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "tooltip/description"));
    const atRest = await drawnInBody(page).count();
    const control = page.getByRole("button", { name: "Publish" });
    await control.hover();
    await standsStill(page.getByRole("tooltip"));

    await control.click();

    await expect(drawnInBody(page)).toHaveCount(atRest);
  });

  test("a finger shows none @coarse", async ({ page }: Fixtures) => {
    await page.clock.install();
    await open(page, addressOf("jade", "light", "tooltip/description"));
    await page.getByRole("button", { name: "Publish" }).tap();

    await page.clock.runFor(2000);

    await expect(page.getByRole("tooltip")).toHaveCount(0);
    // The tap reached the button, which has the focus where a press
    // gives a button the focus.
    if (pressGivesFocus(page)) {
      await expect(page.getByRole("button", { name: "Publish" })).toBeFocused();
    }
  });
});

test.describe("where it stands", () => {
  test("above its control, 10 px away and centered on it, with its arrow at the middle of the control, half past the box's edge", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "long");
    const control = await boxOf(
      page.getByRole("button", { name: "Tâm’s voice" }),
    );
    const box = await boxOf(tooltip);
    const arrow = await boxOf(arrowOf(tooltip));

    expect(box.bottom).toBeCloseTo(control.top - AWAY, 0);
    expect(Math.abs(box.middle - control.middle)).toBeLessThan(1);
    expect(Math.abs(arrow.middle - control.middle)).toBeLessThan(1);
    expect([arrow.width, arrow.height]).toStrictEqual([8, 8]);
    expect(Math.abs(arrow.top + arrow.height / 2 - box.bottom)).toBeLessThan(
      1.5,
    );
  });

  test("it is 240 px wide at most, and longer words wrap", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "long");
    const box = await boxOf(tooltip);

    expect(box.width).toBe(240);
    expect(box.height).toBeGreaterThan(18 * 2);
  });

  test("stacked accents are whole on each line: the box is as tall as its lines of 18 px, and cuts nothing", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "stacked-accents");
    const box = await boxOf(tooltip);

    await expect(tooltip).toHaveCSS("overflow", "visible");
    await expect(tooltip).toHaveText(/^ẤỄỖỰ ấễỗự/u);
    // Its lines, and 4 px above and under them with a 1 px edge.
    expect((box.height - 10) % 18).toBe(0);
    expect(box.height).toBeGreaterThan(18 * 2);
  });

  test("with no room above, it is under its control, and at the edge of the screen it moves in: the arrow stays on the control", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", "tooltip/at-the-edge"));
    await pressTab(page);
    const tooltip = page.getByRole("tooltip");
    await standsStill(tooltip);
    const control = await boxOf(page.getByRole("button", { name: "Lưu nháp" }));
    const box = await boxOf(tooltip);
    const arrow = await boxOf(arrowOf(tooltip));

    expect(box.top).toBeCloseTo(control.bottom + AWAY, 0);
    // A box is placed to a part of a pixel.
    expect(box.right).toBeLessThan(320 - FROM_EDGE + 0.5);
    expect(Math.abs(box.middle - control.middle)).toBeGreaterThan(8);
    expect(Math.abs(arrow.middle - control.middle)).toBeLessThan(1);
    await expect(tooltip).toHaveAttribute("data-side", "bottom");
  });

  test("it is drawn at the end of the page, over what else is there", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "description");
    const placed = tooltip.locator("xpath=..");

    await expect(placed).toHaveCSS("z-index", "50");
    await expect(placed.locator("xpath=..")).toHaveJSProperty(
      "tagName",
      "BODY",
    );
  });
});

/** A side of the screen that a tooltip stands on, as Ark UI names it on the box. */
type Placed = "bottom" | "left" | "right" | "top";

/** A box on the screen, each side in px from the screen's corner. */
type Box = Awaited<ReturnType<typeof boxOf>>;

/** How far `box` is from `control`, on the side of it that the box stands on, in px. */
function awayOn(placed: Placed, control: Box, box: Box): number {
  return {
    bottom: box.top - control.bottom,
    left: control.left - box.right,
    right: box.left - control.right,
    top: control.top - box.bottom,
  }[placed];
}

/** The middle of `box` along the edge of the control that a box on `placed` faces, in px. */
function alongOn(placed: Placed, box: Box): number {
  const across = placed === "left" || placed === "right";
  return across ? box.top + box.height / 2 : box.middle;
}

/** A point of the screen, in px from its corner. */
interface Point {
  readonly across: number;
  readonly down: number;
}

/**
 * The point 2 px past the edge of `box` that faces its control, at the
 * place along it that `arrow` stands at: where the half of the arrow
 * that is drawn is.
 */
function pastEdgeOn(placed: Placed, box: Box, arrow: Box): Point {
  const past = 2;
  return {
    bottom: { across: arrow.middle, down: box.top - past },
    left: { across: box.right + past, down: arrow.top + arrow.height / 2 },
    right: { across: box.left - past, down: arrow.top + arrow.height / 2 },
    top: { across: arrow.middle, down: box.bottom + past },
  }[placed];
}

/** Where the box grows from, in px from its own corner, as the browser computes it. */
async function originOf(tooltip: Readonly<Locator>): Promise<Point> {
  const origin = await tooltip.evaluate((node: Element) =>
    getComputedStyle(node)
      .transformOrigin.split(" ")
      .map((length: string) => Number(length.replace("px", ""))),
  );
  return { across: origin[0] ?? Number.NaN, down: origin[1] ?? Number.NaN };
}

/**
 * Opens the page of the case at `address`, with room around what it
 * draws, moves by the keyboard to its control named `name`, and gives
 * the tooltip once it has appeared.
 */
async function showOn(
  page: Page,
  address: string,
  name: string,
): Promise<Locator> {
  await open(page, addressOf("jade", "light", address));
  // Room for a box of 240 px on each side of what the case draws.
  await page.addStyleTag({ content: "main { padding: 120px 280px 0 }" });
  const control = page.getByRole("button", { name });
  await expect(async () => {
    await pressTab(page);
    await expect(control).toBeFocused({ timeout: 1 });
  }).toPass();
  // The tooltip of the control before it may still be leaving the page.
  const tooltip = page.locator("[role='tooltip'][data-state='open']");
  await standsStill(tooltip);
  return tooltip;
}

test.describe("on a side of its control", () => {
  for (const [address, name, placed] of [
    ["tooltip/sides", "Top", "top"],
    ["tooltip/sides", "Bottom", "bottom"],
    ["tooltip/sides", "Start", "left"],
    ["tooltip/sides", "End", "right"],
    ["tooltip/right-to-left", "Đầu dòng", "right"],
    ["tooltip/right-to-left", "Cuối dòng", "left"],
  ] as const) {
    test(`on ${address}, the tooltip of ${name} stands on the ${placed}: 10 px away, centered, with its arrow at the middle of the control, on the edge that faces it`, async ({
      page,
    }: Fixtures) => {
      const tooltip = await showOn(page, address, name);
      const control = await boxOf(page.getByRole("button", { name }));
      const box = await boxOf(tooltip);
      const arrow = await boxOf(arrowOf(tooltip));
      const drawn = pastEdgeOn(placed, box, arrow);

      await expect(tooltip).toHaveAttribute("data-side", placed);
      expect(awayOn(placed, control, box)).toBeCloseTo(AWAY, 0);
      expect(
        Math.abs(alongOn(placed, box) - alongOn(placed, control)),
      ).toBeLessThan(1);
      expect(
        Math.abs(alongOn(placed, arrow) - alongOn(placed, control)),
      ).toBeLessThan(1);
      expect(
        await arrowOf(tooltip)
          .locator("div")
          .evaluate(
            (tip: Element, point: Point) =>
              document.elementFromPoint(point.across, point.down) === tip,
            drawn,
          ),
      ).toBe(true);
    });

    test(`on ${address}, the tooltip of ${name} grows from its arrow, on the ${placed}`, async ({
      page,
    }: Fixtures) => {
      const tooltip = await showOn(page, address, name);
      const box = await boxOf(tooltip);
      const origin = await originOf(tooltip);

      // The point is 10 px past the edge that faces the control.
      expect(
        {
          bottom: -origin.down,
          left: origin.across - box.width,
          right: -origin.across,
          top: origin.down - box.height,
        }[placed],
      ).toBeCloseTo(AWAY, 0);
    });
  }

  test("beside a control with room on neither side, it stands above or under it, inside the screen", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", "tooltip/beside-without-room"));
    await pressTab(page);
    const tooltip = page.getByRole("tooltip");
    await standsStill(tooltip);
    const control = await boxOf(page.getByRole("button", { name: "Lưu nháp" }));
    const box = await boxOf(tooltip);

    await expect(tooltip).toHaveAttribute("data-side", "bottom");
    expect(box.top).toBeCloseTo(control.bottom + AWAY, 0);
    expect(box.left).toBeGreaterThan(FROM_EDGE - 0.5);
    expect(box.right).toBeLessThan(320 - FROM_EDGE + 0.5);
  });
});

test.describe("in a dialog", () => {
  test("Escape hides the tooltip and leaves the dialog open, with the focus where it was: the next Escape closes the dialog", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "tooltip/in-a-dialog"));
    await pressTab(page);
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    const control = page.getByRole("button", { name: "Xuất bản" });
    await expect(async () => {
      await pressTab(page);
      await expect(control).toBeFocused({ timeout: 1 });
    }).toPass();
    const tooltip = page.getByRole("tooltip", {
      name: "Ai có đường dẫn đều đọc được",
    });
    await standsStill(tooltip);

    await page.keyboard.press("Escape");

    await expect(tooltip).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("data-state", "open");
    await expect(control).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(dialog).toHaveCount(0);
  });
});

test.describe("how it appears", () => {
  test("it fades in over 140 ms, from its arrow", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "tooltip/description"));
    await giveRoomAbove(page);
    await pressTab(page);
    const tooltip = page.getByRole("tooltip");

    await expect(tooltip).toHaveCSS("animation-name", "gom-dialog-in");
    await expect(tooltip).toHaveCSS("animation-duration", "0.14s");
    await standsStill(tooltip);
  });

  test("it appears at once with reduced motion", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const tooltip = await showCase(page, "description");

    await expect(tooltip).toHaveCSS("animation-duration", NO_TIME);
  });

  test("in forced colors the box and its arrow are drawn by their edges", async ({
    page,
  }: Fixtures) => {
    const tooltip = await showCase(page, "description");
    const tip = arrowOf(tooltip).locator("div");

    await expect(tooltip).toHaveCSS("border-top-width", "1px");
    await expect(tooltip).toHaveCSS("border-top-color", TRANSPARENT);
    await expect(tip).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(tooltip).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(tip).toHaveCSS("border-top-width", "1px");
    await expect(tip).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});
