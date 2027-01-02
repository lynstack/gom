/**
 * The contract of NumberField, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  overflowOf,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";
import { saidOn } from "./pages.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens a case of the number field in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `number-field/${name}`));
}

/** The input of the page, and the box around it. */
function fieldOf(page: Page): {
  readonly box: Locator;
  readonly input: Locator;
} {
  return {
    box: page.locator("[data-part='control']"),
    input: page.getByRole("textbox"),
  };
}

/** The height of what `locator` finds, in px. */
async function heightOf(locator: Readonly<Locator>): Promise<number> {
  const height = await locator.evaluate(
    (node: Element) => node.getBoundingClientRect().height,
  );
  return height;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: what is not valid stays as typed, with an edge and a message in destructive, and passes axe`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "number-field/filled"));
    const { box, input } = fieldOf(page);
    const message = "Lớn nhất là 50.000.000.";

    await input.fill("60000000");
    await pressTab(page);

    await expect(input).toHaveValue("60000000");
    await expect(input).toHaveAccessibleDescription(`đ ${message}`);
    await expect(box).toHaveCSS(
      "border-top-color",
      await colorOf(page, "destructive"),
    );
    await expect
      .poll(async () => {
        const said = await saidOn(page);
        return said;
      })
      .toContain(message);
    expect(await violationsOf(page)).toEqual([]);
  });
}

test("writes its marks of thousands once the user leaves it, and not while they type", async ({
  page,
}: Fixtures) => {
  await openCase(page, "empty");
  const { input } = fieldOf(page);

  await input.pressSequentially("2500000");
  await expect(input).toHaveValue("2500000");
  await pressTab(page);

  await expect(input).toHaveValue("2.500.000");
});

test("goes on while a button is held, and stops when it is let go, with the focus left in the input", async ({
  page,
}: Fixtures) => {
  await openCase(page, "filled");
  const { input } = fieldOf(page);
  const more = page.getByRole("button", { name: "Tăng" });
  await input.focus();

  await more.hover();
  await page.mouse.down();
  // The press alone gives 1.501.000, and only a hold goes past 1.509.000.
  await expect(input).toHaveValue(/^1\.5[1-9]/u);
  await page.mouse.up();
  const held = await input.inputValue();
  // Longer than a step of a held button takes.
  await page.waitForTimeout(250);

  await expect(input).toHaveValue(held);
  await expect(input).toBeFocused();
});

test("the wheel of a mouse over it, focused, changes nothing", async ({
  page,
}: Fixtures) => {
  await openCase(page, "filled");
  const { input } = fieldOf(page);
  await input.focus();
  await input.hover();

  await page.mouse.wheel(0, 200);

  await expect(input).toHaveValue("1.500.000");
});

test("is submitted as a program writes it", async ({ page }: Fixtures) => {
  await openCase(page, "in-an-order");
  await fieldOf(page).input.fill("2.500.000 ₫");

  await page.keyboard.press("Enter");

  await expect(page.getByText('Sent: {"amount":"2500000"}')).toBeVisible();
});

test("is 40 px tall, and 36 in compact, with the ring of its focus on its box", async ({
  page,
}: Fixtures) => {
  await openCase(page, "compact");
  expect(await heightOf(fieldOf(page).box)).toBe(36);

  await openCase(page, "filled");
  const { box } = fieldOf(page);
  expect(await heightOf(box)).toBe(40);
  await pressTab(page);

  await expect(box).toHaveCSS("outline-width", "2px");
  await expect(box).toHaveCSS("outline-color", await colorOf(page, "ring"));
});

test("@coarse it and its buttons are 44 px tall, and a long number with its unit is whole", async ({
  page,
}: Fixtures) => {
  await openCase(page, "narrow");
  const { box, input } = fieldOf(page);

  expect(await heightOf(box)).toBe(44);
  expect(await heightOf(page.getByRole("button", { name: "Tăng" }))).toBe(44);
  await expect(input).toHaveCSS("font-size", "16px");
  expect(await overflowOf(input)).toBe(0);
});
