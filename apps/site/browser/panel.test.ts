/**
 * The contract of Panel, on the cases the site draws: which of its two
 * kinds opens at each width, that it is kept, and where the focus goes.
 * What each kind does is in the tests of Popover and of Sheet.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  open,
  overflowOf,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The widest screen on which a panel is a sheet, and the narrowest on which it is a popover, in px. */
const NARROW = 639;
const WIDE = 640;

const HEIGHT = 700;

/** Each kind, and a width of the screen at which a panel is it. */
const KINDS = [
  ["sheet", NARROW],
  ["popover", WIDE],
] as const;

/** The name of the button that closes the sheet of each case. */
const CLOSE = /^(?:Close|Đóng)$/u;

/** Makes the screen `width` px wide, then opens a case of the panel in jade and light. */
async function openCase(
  page: Page,
  name: string,
  width: number,
): Promise<void> {
  await page.setViewportSize({ height: HEIGHT, width });
  await open(page, addressOf("jade", "light", `panel/${name}`));
}

/** The panel that is open, once it stands still. */
async function panelOf(page: Page): Promise<Locator> {
  const panel = page.getByRole("dialog");
  await standsStill(panel);
  return panel;
}

/** Expects the open panel to be of `kind`: a sheet is modal, and has a button that closes it. */
async function isOfKind(page: Page, kind: "popover" | "sheet"): Promise<void> {
  const sheet = kind === "sheet";
  await expect(page.getByRole("button", { name: CLOSE })).toHaveCount(
    Number(sheet),
  );
  await expect(page.locator("[aria-modal=true]")).toHaveCount(Number(sheet));
}

for (const [theme, scheme] of PAGES) {
  for (const [kind, width] of KINDS) {
    test(`${theme} ${scheme}: as a ${kind}, no rule of axe fails`, async ({
      page,
    }: Fixtures) => {
      await page.setViewportSize({ height: HEIGHT, width });
      await open(page, addressOf(theme, scheme, "panel/open-at-first"));
      await panelOf(page);

      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }
}

for (const [kind, width] of KINDS) {
  test(`on a screen ${width} px wide it is a ${kind}, and Escape closes it back to its button`, async ({
    page,
  }: Fixtures) => {
    await openCase(page, "reading", width);
    const button = page.getByRole("button", { name: "Reading" });

    await button.click();
    const panel = await panelOf(page);

    await isOfKind(page, kind);
    await expect(panel).toHaveAccessibleName("Reading");
    await expect(panel).toHaveAccessibleDescription(
      "They apply from the next sentence.",
    );
    // A sheet hides the page behind it, its button too.
    await expect(
      page.getByRole("button", { includeHidden: true, name: "Reading" }),
    ).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");

    await expect(panel).toHaveCount(0);
    await expect(button).toBeFocused();
  });

  test(`a ${kind} stays one when the screen changes, with what was typed, and the next one is chosen again`, async ({
    page,
  }: Fixtures) => {
    const other = KINDS.find(
      ([name]: readonly [string, number]) => name !== kind,
    );
    const [otherKind, otherWidth] = other ?? [kind, width];
    await openCase(page, "with-field", width);
    const button = page.getByRole("button", { name: "Share" });
    await button.click();
    await panelOf(page);
    const field = page.getByRole("textbox", { name: "Their email" });
    await field.fill("lan@example.com");

    await page.setViewportSize({ height: HEIGHT, width: otherWidth });

    await isOfKind(page, kind);
    await expect(field).toHaveValue("lan@example.com");

    await page.getByRole("button", { name: "Send the invitation" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(button).toBeFocused();
    await button.click();
    await panelOf(page);

    await isOfKind(page, otherKind);
  });

  test(`a ${kind} that is open from the start appears once the page answers, is no wider than the screen, and cuts nothing`, async ({
    page,
  }: Fixtures) => {
    await openCase(page, "open-at-first", width);
    const panel = await panelOf(page);

    await isOfKind(page, kind);
    expect(await overflowOf(panel)).toBe(0);
    expect(await overflowOf(panel.locator("[data-part=body]"))).toBe(0);
  });

  test(`a ${kind} that holds more than the screen stays in it, and its content scrolls by the keys`, async ({
    page,
  }: Fixtures) => {
    await openCase(page, "tall", width);
    await page.getByRole("button", { name: "Điều khoản" }).click();
    const panel = await panelOf(page);
    const box = await panel.boundingBox();
    const body = panel.locator("[data-part=body]");

    expect(box?.y).toBeGreaterThanOrEqual(0);
    expect((box?.y ?? 0) + (box?.height ?? HEIGHT)).toBeLessThanOrEqual(HEIGHT);

    await body.focus();
    await page.keyboard.press("End");

    await expect(panel.getByText(/^Điều 30:/u)).toBeInViewport();
  });
}

test("in a sheet the field does not take the focus, and in a popover it does", async ({
  page,
}: Fixtures) => {
  await openCase(page, "with-field", NARROW);
  await page.getByRole("button", { name: "Share" }).click();

  await expect(await panelOf(page)).toBeFocused();

  await openCase(page, "with-field", WIDE);
  await page.getByRole("button", { name: "Share" }).click();
  await panelOf(page);

  await expect(page.getByRole("textbox")).toBeFocused();
});
