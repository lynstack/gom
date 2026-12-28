/**
 * The contract of Switch, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, overflowOf, test } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of a switch: the control a screen reader meets, and what a person sees of it. */
interface Parts {
  readonly control: Locator;
  readonly row: Locator;
  readonly thumb: Locator;
  readonly track: Locator;
}

/** The parts of the switch named `name`: its row is the label that holds it, and the track follows the control. */
function partsOf(page: Page, name: string): Parts {
  const control = page.getByRole("switch", { name });
  const row = page.locator("label").filter({ has: control });
  const track = row.locator("> span").last();
  return { control, row, thumb: track.locator("> span"), track };
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("off, it is a switch named by its label, with a track in card edged in input and a thumb in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/off"));
      const { control, thumb, track } = partsOf(page, "Notifications");

      await expect(control).not.toBeChecked();
      await expect(track).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(track).toHaveCSS("border-top-width", "1px");
      await expect(track).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(thumb).toHaveCSS(
        "background-color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("on, its track is in primary and its thumb in primary-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/on"));
      const { control, thumb, track } = partsOf(page, "Tự động phát");

      await expect(control).toBeChecked();
      await expect(track).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(thumb).toHaveCSS(
        "background-color",
        await colorOf(page, "primary-foreground"),
      );
    });

    test("hovered anywhere on its row, off, the track takes the fill of accent", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/off"));
      const { track } = partsOf(page, "Notifications");

      await page.getByText("Notifications").hover();

      await expect(track).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
    });

    test("hovered, on, the track takes another fill, and not that of accent", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/on"));
      const { track } = partsOf(page, "Tự động phát");
      const atRest = await colorOf(page, "primary");

      await expect(track).toHaveCSS("background-color", atRest);

      await track.hover();

      await expect(track).not.toHaveCSS("background-color", atRest);
      await expect(track).not.toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
    });

    test("Tab moves focus to it, and shows the ring around the track, 2 px wide and 2 px away", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/off"));
      const { control, track } = partsOf(page, "Notifications");

      await expect(track).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(control).toBeFocused();
      await expect(track).toHaveCSS("outline-style", "solid");
      await expect(track).toHaveCSS("outline-width", "2px");
      await expect(track).toHaveCSS("outline-offset", "2px");
      await expect(track).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });

    test("Space turns it on, and its track takes the fill of on, then off, and that of off", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "switch/off"));
      const { control, track } = partsOf(page, "Notifications");

      await pressTab(page);
      await page.keyboard.press(" ");

      await expect(control).toBeChecked();
      await expect(track).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(track).toHaveCSS("border-top-color", TRANSPARENT);

      await page.keyboard.press(" ");

      await expect(control).not.toBeChecked();
      await expect(track).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
    });
  });
}

test.describe("its size", () => {
  test("the track is 44 px by 24 px, a pill, and the thumb 16 px, a circle, 3 px inside the track's edge", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/off"));
    const { thumb, track } = partsOf(page, "Notifications");

    await expect(track).toHaveCSS("width", "44px");
    await expect(track).toHaveCSS("height", "24px");
    await expect(thumb).toHaveCSS("width", "16px");
    await expect(thumb).toHaveCSS("height", "16px");

    const boxes = await track.evaluate((node: Element) => {
      const outer = node.getBoundingClientRect();
      const inner = node.firstElementChild?.getBoundingClientRect();
      return {
        corner: Number(
          getComputedStyle(node).borderTopLeftRadius.replace("px", ""),
        ),
        fromStart: (inner?.left ?? 0) - outer.left,
        fromTop: (inner?.top ?? 0) - outer.top,
        thumbCorner: Number(
          getComputedStyle(
            node.firstElementChild ?? node,
          ).borderTopLeftRadius.replace("px", ""),
        ),
      };
    });

    expect(boxes.fromStart).toBe(4);
    expect(boxes.fromTop).toBe(4);
    expect(boxes.corner).toBeGreaterThanOrEqual(12);
    expect(boxes.thumbCorner).toBeGreaterThanOrEqual(8);
  });

  test("the label is 14 px on a 20 px line at weight 500, level with the track, and the description at 400 in muted-foreground", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/with-description"));
    const { control, track } = partsOf(page, "Remember this device");
    const label = page.getByText("Remember this device");
    const description = page.getByText("You won't need the code next time.");

    await expect(control).toHaveAccessibleDescription(
      "You won't need the code next time.",
    );
    await expect(label).toHaveCSS("font-size", "14px");
    await expect(label).toHaveCSS("line-height", "20px");
    await expect(label).toHaveCSS("font-weight", "500");
    await expect(label).toHaveCSS("font-family", TYPEFACE);
    await expect(description).toHaveCSS("font-size", "14px");
    await expect(description).toHaveCSS("line-height", "20px");
    await expect(description).toHaveCSS("font-weight", "400");
    await expect(description).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );

    const labelBox = await label.boundingBox();
    const trackBox = await track.boundingBox();
    const gap = await description.evaluate(
      (node: Element) =>
        node.getBoundingClientRect().top -
        (node.previousElementSibling?.getBoundingClientRect().bottom ?? 0),
    );

    expect((labelBox?.y ?? 0) + (labelBox?.height ?? 0) / 2).toBe(
      (trackBox?.y ?? 0) + (trackBox?.height ?? 0) / 2,
    );
    expect(gap).toBe(2);
  });

  test("the row is as wide as what holds it, with the track at its end", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/off"));
    const { row, track } = partsOf(page, "Notifications");

    const edges = await row.evaluate((node: Element) => ({
      holder: node.parentElement?.getBoundingClientRect().width,
      right: node.getBoundingClientRect().right,
      width: node.getBoundingClientRect().width,
    }));
    const trackBox = await track.boundingBox();

    expect(edges.width).toBe(edges.holder);
    expect((trackBox?.x ?? 0) + (trackBox?.width ?? 0)).toBe(edges.right);
  });

  test("on a coarse pointer the row is 44 px tall @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/off"));
    const { row } = partsOf(page, "Notifications");

    await expect(row).toHaveCSS("height", "44px");
  });
});

test.describe("the thumb", () => {
  test("slides 20 px to the end of the track when the switch is turned on, and back when it is turned off", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/off"));
    const { row, thumb } = partsOf(page, "Notifications");

    await expect(thumb).toHaveCSS("translate", "none");

    await row.click();

    await expect(thumb).toHaveCSS("translate", /^20px/u);

    await row.click();

    await expect(thumb).toHaveCSS("translate", "none");
  });

  test("slides the other way where the text runs right to left, with the track at the left end", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/right-to-left"));
    const { row, thumb, track } = partsOf(page, "Thông báo đẩy");

    await expect(thumb).toHaveCSS("translate", /^-20px/u);

    const rowBox = await row.boundingBox();
    const trackBox = await track.boundingBox();

    expect(trackBox?.x).toBe(rowBox?.x);
  });
});

test.describe("a press", () => {
  test("makes the track give, to a scale of 0.97", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/off"));
    const { row, track } = partsOf(page, "Notifications");

    await row.hover();
    await page.mouse.down();

    await expect(track).toHaveCSS("scale", "0.97");

    await page.mouse.up();

    await expect(track).toHaveCSS("scale", "none");
  });

  test("moves nothing with reduced motion", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "switch/off"));
    const { row, thumb, track } = partsOf(page, "Notifications");

    await row.hover();
    await page.mouse.down();

    await expect(track).toHaveCSS("scale", "none");
    await expect(track).toHaveCSS("transition-duration", NO_TIME);
    await expect(thumb).toHaveCSS("transition-duration", NO_TIME);

    await page.mouse.up();
  });

  test("does not make a busy switch give under Space, nor turn it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/on-busy"));
    const { control, track } = partsOf(page, "Sao lưu tự động");

    await pressTab(page);
    await page.keyboard.down(" ");

    await expect(control).toBeFocused();
    await expect(track).toHaveCSS("scale", "none");

    await page.keyboard.up(" ");

    await expect(control).toBeChecked();
  });
});

test.describe("busy and disabled", () => {
  test("a busy switch reads as disabled, is dimmed to half, takes focus and takes no pointer", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/on-busy"));
    const { control, row } = partsOf(page, "Sao lưu tự động");

    await pressTab(page);

    await expect(control).toBeFocused();
    await expect(control).toHaveAttribute("aria-disabled", "true");
    await expect(row).toHaveCSS("opacity", "0.5");
    await expect(row).toHaveCSS("pointer-events", "none");
  });

  for (const [address, name] of [
    ["switch/off-disabled", "Chia sẻ vị trí"],
    ["switch/on-disabled", "Đồng bộ qua mạng di động"],
  ] as const) {
    test(`${address} is dimmed to half, and takes no focus and no pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const { control, row } = partsOf(page, name);

      await pressTab(page);

      await expect(control).toBeDisabled();
      await expect(control).not.toBeFocused();
      await expect(row).toHaveCSS("opacity", "0.5");
      await expect(row).toHaveCSS("pointer-events", "none");
    });
  }
});

test.describe("in forced colors", () => {
  test("the track that shows no edge when on, and the thumb, which is all edge, are drawn", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/on"));
    const { thumb, track } = partsOf(page, "Tự động phát");

    await expect(track).toHaveCSS("border-top-width", "1px");
    await expect(track).toHaveCSS("border-top-color", TRANSPARENT);
    await expect(thumb).toHaveCSS("border-top-width", "8px");
    await expect(thumb).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(track).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(thumb).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});

test.describe("a long label", () => {
  test("wraps with its description, no word cut, and the track keeps its size", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/long-label"));
    const { row, track } = partsOf(page, "Tự động gửi lại");

    const box = await row.evaluate((node: Element) => ({
      clientWidth: node.clientWidth,
      height: node.getBoundingClientRect().height,
      scrollWidth: node.scrollWidth,
    }));

    expect(box.height).toBeGreaterThan(100);
    expect(box.scrollWidth).toBe(box.clientWidth);
    await expect(track).toHaveCSS("width", "44px");
    await expect(track).toHaveCSS("height", "24px");
  });
});

test.describe("a word too long for its line", () => {
  test("breaks, in the label and the description: the row is no wider than its place, and the track keeps its size", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/long-word"));
    const { row, track } = partsOf(
      page,
      "TựĐộngGửiLạiNhữngTinNhắnChưaĐếnNơiKhiMấtKếtNốiMạng",
    );

    expect(await overflowOf(row)).toBe(0);
    await expect(row).toHaveCSS("width", "256px");
    await expect(track).toHaveCSS("width", "44px");
  });
});

test.describe("in a form", () => {
  test("with a name, the form holds it under that name while it is on, as it holds a checkbox, and no longer once it is off", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "switch/named"));
    const held = async (): Promise<unknown> => {
      const entries = await page.evaluate(() => [
        ...new FormData(document.querySelector("form") ?? undefined).entries(),
      ]);
      return entries;
    };

    expect(await held()).toStrictEqual([["ban-tin", "on"]]);

    await partsOf(page, "Nhận tin khuyến mãi").row.click();

    expect(await held()).toStrictEqual([
      ["ban-tin", "on"],
      ["khuyen-mai", "on"],
    ]);

    await partsOf(page, "Nhận bản tin hằng tuần").row.click();

    expect(await held()).toStrictEqual([["khuyen-mai", "on"]]);
  });
});
