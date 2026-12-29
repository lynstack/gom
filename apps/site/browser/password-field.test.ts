/**
 * The contract of PasswordField, on the cases the site draws: what it
 * has that a TextField has not, a button in its input.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, forceColors, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, overflowOf, test } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The input named `name`, which has no role while it hides what it holds. */
function inputOf(page: Page, name: string): Locator {
  return page.getByLabel(name, { exact: true });
}

/** Where the button stands in its input, in px from each edge, and how large it is. */
async function placeOf(
  input: Readonly<Locator>,
): Promise<Readonly<Record<string, number>>> {
  const place = await input.evaluate((node: Element) => {
    const box = node.getBoundingClientRect();
    const button = node.nextElementSibling?.getBoundingClientRect();
    return {
      fromBottom: box.bottom - (button?.bottom ?? 0),
      fromEnd: box.right - (button?.right ?? 0),
      fromTop: (button?.top ?? 0) - box.top,
      height: button?.height ?? 0,
      input: box.height,
      room: Number(getComputedStyle(node).paddingRight.replace("px", "")),
      width: button?.width ?? 0,
    };
  });
  return place;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its input is a text field's, and its button an eye in muted-foreground, on accent under the pointer", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "password-field/empty"));
      const input = inputOf(page, "Mật khẩu");
      const button = page.getByRole("button", { name: "Hiện mật khẩu" });

      await expect(input).toHaveAttribute("type", "password");
      await expect(input).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(input).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );

      await button.hover();

      await expect(button).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "accent-foreground"),
      );
    });

    test("Tab goes to the input, then to its button, whose ring is 2 px wide and inside its edge", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "password-field/empty"));
      const button = page.getByRole("button", { name: "Hiện mật khẩu" });

      await pressTab(page);

      await expect(inputOf(page, "Mật khẩu")).toBeFocused();
      await expect(button).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(button).toBeFocused();
      await expect(button).toHaveCSS("outline-style", "solid");
      await expect(button).toHaveCSS("outline-width", "2px");
      await expect(button).toHaveCSS("outline-offset", "-2px");
      await expect(button).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });
  });
}

test.describe("showing the password", () => {
  test("a click on the button shows what was typed, Vietnamese letters among them, and a second hides it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "password-field/empty"));
    const input = inputOf(page, "Mật khẩu");
    await input.pressSequentially("Ễnh ương 42");

    await page.getByRole("button", { name: "Hiện mật khẩu" }).click();

    await expect(input).toHaveAttribute("type", "text");
    await expect(input).toHaveValue("Ễnh ương 42");

    await page.getByRole("button", { name: "Ẩn mật khẩu" }).click();

    await expect(input).toHaveAttribute("type", "password");
    await expect(input).toHaveValue("Ễnh ương 42");
  });

  for (const key of ["Enter", "Space"] as const) {
    test(`${key} on the button shows it, and the focus stays there`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "password-field/empty"));

      await page.getByRole("button", { name: "Hiện mật khẩu" }).press(key);

      await expect(inputOf(page, "Mật khẩu")).toHaveAttribute("type", "text");
      await expect(
        page.getByRole("button", { name: "Ẩn mật khẩu" }),
      ).toBeFocused();
    });
  }

  test("an app that holds `visible` shows a password it fills in, and the button still hides it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "password-field/suggested"));
    const input = inputOf(page, "New password");

    await expect(input).toHaveAttribute("type", "password");

    await page.getByRole("button", { name: "Suggest" }).click();

    await expect(input).toHaveAttribute("type", "text");
    await expect(input).toHaveValue("copper-lantern-42-meadow");

    await page.getByRole("button", { name: "Hide password" }).click();

    await expect(input).toHaveAttribute("type", "password");
  });
});

test.describe("its size", () => {
  for (const name of ["sign-in", "stacked-accents"] as const) {
    test(`the button is 32 px square, 4 px from the edges of an input of 40 px, in ${name}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `password-field/${name}`));

      expect(await placeOf(page.locator("main input"))).toStrictEqual({
        fromBottom: 4,
        fromEnd: 4,
        fromTop: 4,
        height: 32,
        input: 40,
        room: 44,
        width: 32,
      });
    });
  }

  test("on a coarse pointer the button is 44 px square, the whole end of the input @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "password-field/sign-in"));

    expect(await placeOf(page.locator("main input"))).toStrictEqual({
      fromBottom: 0,
      fromEnd: 0,
      fromTop: 0,
      height: 44,
      input: 44,
      room: 44,
      width: 44,
    });
  });

  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`it stands level with the button beside it, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "password-field/suggested"));
      const input = await inputOf(page, "New password").boundingBox();
      const button = await page
        .getByRole("button", { name: "Suggest" })
        .boundingBox();

      expect([button?.y, button?.height]).toStrictEqual([
        input?.y,
        input?.height,
      ]);
    });
  }

  test("a value too long for the input ends before the button, and the field is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "password-field/long"));
    const input = page.locator("main input");
    const over = await input.evaluate(
      (node: Element) => node.scrollWidth - node.clientWidth,
    );

    expect(over).toBeGreaterThan(0);
    await expect(input).toHaveCSS("text-overflow", "ellipsis");
    expect(await overflowOf(input.locator("xpath=../.."))).toBe(0);
  });
});

test.describe("disabled", () => {
  test("neither the input nor its button takes the focus, and the whole is dimmed once", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "password-field/disabled"));
    const input = inputOf(page, "Mật khẩu đã khóa");
    const button = page.getByRole("button", { name: "Hiện mật khẩu" });

    await pressTab(page);

    await expect(input).toBeDisabled();
    await expect(button).toBeDisabled();
    await expect(button).toHaveCSS("opacity", "1");
    await expect(input.locator("xpath=../..")).toHaveCSS("opacity", "0.5");
    await expect(page.locator("main :focus")).toHaveCount(0);
  });
});

test.describe("in forced colors", () => {
  test("the button is drawn by its edge", async ({ page }: Fixtures) => {
    await forceColors(page);
    await open(page, addressOf("jade", "light", "password-field/empty"));
    const button = page.getByRole("button", { name: "Hiện mật khẩu" });

    await expect(button).toHaveCSS("border-top-width", "1px");
    await expect(button).toHaveCSS("border-top-style", "solid");
    await expect(button).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });
});

test.describe("with reduced motion", () => {
  test("the colors of the button change at once", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "password-field/empty"));

    await expect(page.getByRole("button", { name: "Hiện mật khẩu" })).toHaveCSS(
      "transition-duration",
      NO_TIME,
    );
  });
});
