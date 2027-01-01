/**
 * The contract of Button, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import { NO_TIME, TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, test, tintOf } from "./site.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each variant with a fill: the name of its case's button, and the tokens it is drawn with. */
const FILLED = [
  ["primary", "Lưu thay đổi", "primary", "primary-foreground"],
  ["secondary", "Hủy", "secondary", "secondary-foreground"],
  ["outline", "Xuất tệp", "card", "foreground"],
  ["destructive-outline", "Ngừng chia sẻ", "card", "destructive"],
  ["destructive", "Xóa vĩnh viễn", "destructive", "destructive-foreground"],
  ["success", "2 thiết bị", "success", "success-foreground"],
  ["warning", "Mất kết nối", "warning", "warning-foreground"],
] as const;

/** Each variant with no fill: the name of its case's button, and the token of its text. */
const UNFILLED = [
  ["ghost", "Bỏ qua", "muted-foreground"],
  ["destructive-ghost", "Gỡ mã hóa", "destructive"],
  ["link", "Xem tất cả", "primary"],
] as const;

/** Each variant that hovers to the fill of `accent`. */
const NEUTRAL = [
  ["secondary", "Hủy"],
  ["outline", "Xuất tệp"],
  ["ghost", "Bỏ qua"],
] as const;

/** Each variant whose edge is not seen at rest. */
const EDGELESS = [
  ["primary", "Lưu thay đổi"],
  ["secondary", "Hủy"],
  ["ghost", "Bỏ qua"],
  ["destructive", "Xóa vĩnh viễn"],
  ["destructive-ghost", "Gỡ mã hóa"],
  ["link", "Xem tất cả"],
  ["active", "Mật khẩu"],
  ["success", "2 thiết bị"],
  ["warning", "Mất kết nối"],
] as const;

/** Each variant that says a state: its button, its token, how opaque that is hovered, in percent, and the token of its text. */
const STATES = [
  ["active", "Mật khẩu", "primary", 15, "primary"],
  ["success", "2 thiết bị", "success", 80, "success-foreground"],
  ["warning", "Mất kết nối", "warning", 80, "warning-foreground"],
] as const;

const SIZES = [
  ["button/xs", "Thử lại", "28px", "8px", "12px"],
  ["button/sm", "Lưu", "32px", "10px", "14px"],
  ["button/compact", "Chia sẻ", "36px", "10px", "14px"],
  ["button/primary", "Lưu thay đổi", "40px", "12px", "14px"],
  ["button/lg", "Tiếp tục", "48px", "14px", "16px"],
] as const;

/** The opacity of `destructive` under a quiet destructive button that is hovered, and of `primary` under an active one at rest, in percent. */
const TINT = 10;

const TRANSPARENT = "rgba(0, 0, 0, 0)";

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    for (const [variant, name, fill, text] of FILLED) {
      test(`${variant} is a button named by its label, in ${fill} and ${text}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `button/${variant}`));
        const button = page.getByRole("button", { name });

        await expect(button).toHaveAttribute("type", "button");
        await expect(button).toHaveCSS(
          "background-color",
          await colorOf(page, fill),
        );
        await expect(button).toHaveCSS("color", await colorOf(page, text));
      });
    }

    for (const [variant, name, text] of UNFILLED) {
      test(`${variant} has no fill, and its text is in ${text}`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `button/${variant}`));
        const button = page.getByRole("button", { name });

        await expect(button).toHaveCSS("background-color", TRANSPARENT);
        await expect(button).toHaveCSS("color", await colorOf(page, text));
      });
    }

    test("outline has an edge that is seen, 1 px wide, in input", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/outline"));
      const button = page.getByRole("button", { name: "Xuất tệp" });

      await expect(button).toHaveCSS("border-top-width", "1px");
      await expect(button).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
    });

    test("destructive-outline has an edge in destructive, and hovered is filled with it", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/destructive-outline"));
      const button = page.getByRole("button", { name: "Ngừng chia sẻ" });
      const red = await colorOf(page, "destructive");

      await expect(button).toHaveCSS("border-top-width", "1px");
      await expect(button).toHaveCSS("border-top-color", red);

      await button.hover();

      await expect(button).toHaveCSS("background-color", red);
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "destructive-foreground"),
      );
    });

    test("Tab moves focus to it, and shows the ring 2 px wide and 2 px away", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/primary"));
      const button = page.getByRole("button", { name: "Lưu thay đổi" });

      await expect(button).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(button).toBeFocused();
      await expect(button).toHaveCSS("outline-style", "solid");
      await expect(button).toHaveCSS("outline-width", "2px");
      await expect(button).toHaveCSS("outline-offset", "2px");
      await expect(button).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });

    test("hovered, primary takes another fill", async ({ page }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/primary"));
      const button = page.getByRole("button", { name: "Lưu thay đổi" });
      const atRest = await colorOf(page, "primary");

      await expect(button).toHaveCSS("background-color", atRest);

      await button.hover();

      await expect(button).not.toHaveCSS("background-color", atRest);
    });

    test("hovered, destructive-ghost takes a tint of destructive, and keeps its text", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/destructive-ghost"));
      const button = page.getByRole("button", { name: "Gỡ mã hóa" });

      await button.hover();

      await expect(button).toHaveCSS(
        "background-color",
        await tintOf(page, "destructive", TINT),
      );
      await expect(button).toHaveCSS(
        "color",
        await colorOf(page, "destructive"),
      );
    });

    test("active has the tint of a selected item, and its text is in primary", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "button/active"));
      const button = page.getByRole("button", { name: "Mật khẩu" });

      await expect(button).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", TINT),
      );
      await expect(button).toHaveCSS("color", await colorOf(page, "primary"));
    });

    for (const [variant, name, token, opacity, text] of STATES) {
      test(`hovered, ${variant} takes ${token} at ${opacity}%, and keeps its text`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `button/${variant}`));
        const button = page.getByRole("button", { name });

        await button.hover();

        await expect(button).toHaveCSS(
          "background-color",
          await tintOf(page, token, opacity),
        );
        await expect(button).toHaveCSS("color", await colorOf(page, text));
      });
    }

    for (const [variant, name] of NEUTRAL) {
      test(`hovered, ${variant} takes the fill of accent`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, `button/${variant}`));
        const button = page.getByRole("button", { name });

        await button.hover();

        await expect(button).toHaveCSS(
          "background-color",
          await colorOf(page, "accent"),
        );
      });
    }
  });
}

test.describe("in each size", () => {
  for (const [address, name, height, corner, font] of SIZES) {
    test(`${address} is ${height} tall, with a corner of ${corner} and text of ${font}`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const button = page.getByRole("button", { name });

      await expect(button).toHaveCSS("height", height);
      await expect(button).toHaveCSS("border-top-left-radius", corner);
      await expect(button).toHaveCSS("font-size", font);
      await expect(button).toHaveCSS("font-weight", "500");
      await expect(button).toHaveCSS("font-family", TYPEFACE);
    });
  }
});

test.describe("a press", () => {
  test("makes it give, to a scale of 0.97", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "button/primary"));
    const button = page.getByRole("button", { name: "Lưu thay đổi" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "0.97");

    await page.mouse.up();

    await expect(button).toHaveCSS("scale", "none");
  });

  test("moves nothing with reduced motion", async ({ page }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, addressOf("jade", "light", "button/primary"));
    const button = page.getByRole("button", { name: "Lưu thay đổi" });

    await button.hover();
    await page.mouse.down();

    await expect(button).toHaveCSS("scale", "none");
    await expect(button).toHaveCSS("transition-duration", NO_TIME);

    await page.mouse.up();
  });

  test("does not make a busy button give under Space", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "button/primary-busy"));
    const button = page.getByRole("button", { name: "Đang lưu…" });

    await pressTab(page);
    await page.keyboard.down(" ");

    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("scale", "none");

    await page.keyboard.up(" ");
  });
});

test.describe("busy and disabled", () => {
  test("a busy button reads as disabled, is dimmed to half, and takes focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "button/primary-busy"));
    const button = page.getByRole("button", { name: "Đang lưu…" });

    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveCSS("opacity", "0.5");
    await expect(button).toHaveCSS("pointer-events", "none");
  });

  test("a disabled button is dimmed to half, and takes no focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "button/primary-disabled"));
    const button = page.getByRole("button", { name: "Lưu thay đổi" });

    await pressTab(page);

    await expect(button).toBeDisabled();
    await expect(button).not.toBeFocused();
    await expect(button).toHaveCSS("opacity", "0.5");
  });
});

test.describe("the edge of a variant that shows none at rest", () => {
  for (const [variant, name] of EDGELESS) {
    test(`${variant}: 1 px wide and transparent, and drawn in forced colors`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `button/${variant}`));
      const button = page.getByRole("button", { name });

      await expect(button).toHaveCSS("border-top-width", "1px");
      await expect(button).toHaveCSS("border-top-color", TRANSPARENT);

      await forceColors(page);

      await expect(button).not.toHaveCSS("border-top-color", TRANSPARENT);
    });
  }
});

test.describe("a long label", () => {
  test("wraps, and the button grows, with no word cut", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "button/long-label"));
    const button = page.getByRole("button", { name: /^Gửi lại đường dẫn/u });

    const box = await button.evaluate((node: Element) => ({
      clientWidth: node.clientWidth,
      height: node.getBoundingClientRect().height,
      scrollWidth: node.scrollWidth,
    }));

    expect(box.height).toBeGreaterThan(48);
    expect(box.scrollWidth).toBe(box.clientWidth);
    await expect(button).toHaveCSS("white-space", "normal");
  });
});
