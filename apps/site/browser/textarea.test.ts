/**
 * The contract of Textarea, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, pressTab } from "./engines.ts";
import { PAGES, addressOf, colorOf, open, overflowOf, test } from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of a text area: the control a screen reader meets, its label, and the column that holds them. */
interface Parts {
  readonly area: Locator;
  readonly label: Locator;
  readonly whole: Locator;
}

/** The parts of the text area named `name`: the column is what holds the control. */
function partsOf(page: Page, name: string): Parts {
  const area = page.getByRole("textbox", { exact: true, name });
  return {
    area,
    label: page.locator("label").filter({ hasText: name }),
    whole: area.locator("xpath=.."),
  };
}

/** What a test measures of a text area: its box beside what its rows make, and the room its line gives the letters. */
interface Measured {
  /** How far the ink of the letters rises above their baseline, in px. */
  readonly ink: number;
  /** The box as its rows, its padding and its edge make it, in px. */
  readonly made: number;
  /** How far the line reaches above the baseline, in px. */
  readonly room: number;
  /** The box as the browser draws it, in px. */
  readonly tall: number;
}

/**
 * The box of the text area named `name` beside what its rows and its
 * padding make, and the ink of `letters` in its font beside the room that
 * its line gives them.
 */
async function measure(
  page: Page,
  name: string,
  letters: string,
): Promise<Measured> {
  const area = page.getByRole("textbox", { exact: true, name });
  const measured = await area.evaluate((node: Element, text: string) => {
    const style = getComputedStyle(node);
    const pen = document.createElement("canvas").getContext("2d");
    if (pen === null) {
      return { ink: Number.NaN, made: 0, room: 0, tall: 0 };
    }
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const drawn = pen.measureText(text);
    const line = Number(style.lineHeight.replace("px", ""));
    const font = drawn.fontBoundingBoxAscent + drawn.fontBoundingBoxDescent;
    return {
      ink: drawn.actualBoundingBoxAscent,
      made:
        line * Number(node.getAttribute("rows")) +
        Number(style.paddingTop.replace("px", "")) +
        Number(style.paddingBottom.replace("px", "")) +
        Number(style.borderTopWidth.replace("px", "")) +
        Number(style.borderBottomWidth.replace("px", "")),
      room: drawn.fontBoundingBoxAscent + (line - font) / 2,
      tall: node.getBoundingClientRect().height,
    };
  }, letters);
  return measured;
}

/** How far the text area scrolls each way: what it holds beside what it shows. */
async function scrollOf(
  area: Readonly<Locator>,
): Promise<{ readonly down: boolean; readonly sideways: boolean }> {
  const scroll = await area.evaluate((node: Element) => ({
    down: node.scrollHeight > node.clientHeight,
    sideways: node.scrollWidth > node.clientWidth,
  }));
  return scroll;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("empty, it is a text field of several lines named by its label, on card with an edge in input and a placeholder in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "textarea/empty"));
      const { area } = partsOf(page, "Ghi chú");

      await expect(area).toHaveValue("");
      await expect(area).toHaveJSProperty("tagName", "TEXTAREA");
      await expect(area).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(area).toHaveCSS("border-top-width", "1px");
      await expect(area).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      expect(
        await area.evaluate(
          (node: Element) => getComputedStyle(node, "::placeholder").color,
        ),
      ).toBe(await colorOf(page, "muted-foreground"));
    });

    test("filled, its text is in foreground", async ({ page }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "textarea/filled"));
      const { area } = partsOf(page, "Ghi chú đã lưu");

      await expect(area).toHaveValue(
        "Phần đầu hơi nhỏ tiếng.\nTừ phút thứ năm thì rõ hơn.",
      );
      await expect(area).toHaveCSS("color", await colorOf(page, "foreground"));
    });

    test("invalid, its edge and its error are in destructive, and its description in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "textarea/invalid"));
      const { area } = partsOf(page, "Message");
      const destructive = await colorOf(page, "destructive");
      const error = page.getByText(/characters too long\.$/u);

      await expect(area).toHaveAttribute("aria-invalid", "true");
      await expect(area).toHaveAccessibleDescription(
        /^Up to 80 characters\. This message is \d+ characters too long\.$/u,
      );
      await expect(area).toHaveCSS("border-top-color", destructive);
      await expect(error).toHaveCSS("color", destructive);
      await expect(page.getByText("Up to 80 characters.")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("Tab moves focus to it, and shows the ring on its edge, 2 px wide", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "textarea/empty"));
      const { area } = partsOf(page, "Ghi chú");

      await expect(area).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(area).toBeFocused();
      await expect(area).toHaveCSS("outline-style", "solid");
      await expect(area).toHaveCSS("outline-width", "2px");
      await expect(area).toHaveCSS("outline-offset", "-1px");
      await expect(area).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });
  });
}

test.describe("its focus", () => {
  test("shows for a pointer too, and its label moves it there", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/empty"));
    const { area, label } = partsOf(page, "Ghi chú");

    await label.click();

    await expect(area).toBeFocused();
    await expect(area).toHaveCSS("outline-style", "solid");
    await expect(area).toHaveCSS("outline-width", "2px");
  });

  test("Tab leaves it: it types no tab", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/label-hidden"));
    const { area } = partsOf(page, "Comment");

    await pressTab(page);
    await expect(area).toBeFocused();
    await pressTab(page);

    await expect(page.getByRole("button", { name: "Comment" })).toBeFocused();
    await expect(area).toHaveValue("");
  });
});

test.describe("typing", () => {
  test("shows what a person writes, Vietnamese letters among them, and Enter starts a new line", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/empty"));
    const { area } = partsOf(page, "Ghi chú");

    await area.pressSequentially("Đỗ Ngữ");
    await page.keyboard.press("Enter");
    await area.pressSequentially("dòng hai");

    await expect(area).toHaveValue("Đỗ Ngữ\ndòng hai");
  });

  test("an example that counts says how far past its limit the text is, and is valid again under it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/invalid"));
    const { area } = partsOf(page, "Message");

    await expect(area).toHaveAttribute("aria-invalid", "true");

    await area.fill("Hi Lan.");

    await expect(area).not.toHaveAttribute("aria-invalid");
    await expect(area).toHaveAccessibleDescription("Up to 80 characters.");
    await expect(page.getByText(/characters too long/u)).toHaveCount(0);
  });
});

test.describe("its size", () => {
  test("three rows are 88 px tall, with a corner of 10 px, and text of 14 px on a 24 px line at weight 400", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/filled"));
    const { area } = partsOf(page, "Ghi chú đã lưu");

    await expect(area).toHaveAttribute("rows", "3");
    await expect(area).toHaveCSS("height", "88px");
    await expect(area).toHaveCSS("border-top-left-radius", "10px");
    await expect(area).toHaveCSS("padding-left", "12px");
    await expect(area).toHaveCSS("padding-right", "12px");
    await expect(area).toHaveCSS("padding-top", "7px");
    await expect(area).toHaveCSS("padding-bottom", "7px");
    await expect(area).toHaveCSS("font-size", "14px");
    await expect(area).toHaveCSS("line-height", "24px");
    await expect(area).toHaveCSS("font-weight", "400");
    await expect(area).toHaveCSS("font-family", TYPEFACE);
  });

  test("it is as tall as the rows the app says: eight are 208 px", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/rows"));
    const { area } = partsOf(page, "Notes");

    await expect(area).toHaveAttribute("rows", "8");
    await expect(area).toHaveCSS("height", "208px");
  });

  test("two rows are 64 px, under which it never is", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/stacked-accents"));
    const { area } = partsOf(page, "Họ và tên");

    await expect(area).toHaveAttribute("rows", "2");
    await expect(area).toHaveCSS("height", "64px");
    await expect(area).toHaveCSS("min-height", "64px");
  });

  test("the label is 14 px on a 20 px line at weight 500, the description 2 px under it, and the text area and the error 6 px apart from the words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/invalid"));
    const { label, whole } = partsOf(page, "Message");

    await expect(label).toHaveCSS("font-size", "14px");
    await expect(label).toHaveCSS("line-height", "20px");
    await expect(label).toHaveCSS("font-weight", "500");

    const gaps = await whole.evaluate((node: Element) => {
      const text = node.firstElementChild?.getBoundingClientRect();
      const box = node.querySelector("textarea")?.getBoundingClientRect();
      const wrong = node
        .querySelector("[id$='-error']")
        ?.getBoundingClientRect();
      const [name, help] = [...(node.firstElementChild?.children ?? [])].map(
        (child: Element) => child.getBoundingClientRect(),
      );
      return {
        aboveTheBox: (box?.top ?? 0) - (text?.bottom ?? 0),
        underTheBox: (wrong?.top ?? 0) - (box?.bottom ?? 0),
        underTheLabel: (help?.top ?? 0) - (name?.bottom ?? 0),
      };
    });

    expect(gaps).toStrictEqual({
      aboveTheBox: 6,
      underTheBox: 6,
      underTheLabel: 2,
    });
  });

  test("it is as wide as what holds it", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/empty"));
    const { area, whole } = partsOf(page, "Ghi chú");

    const widths = await whole.evaluate((node: Element) => [
      node.getBoundingClientRect().width,
      node.parentElement?.getBoundingClientRect().width,
      node.querySelector("textarea")?.getBoundingClientRect().width,
    ]);

    expect(widths).toStrictEqual([320, 320, 320]);
    await expect(area).toBeVisible();
  });

  test("on a coarse pointer its text is 16 px on a 28 px line: three rows are 100 px, and it is never under 72 px @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/filled"));
    const { area } = partsOf(page, "Ghi chú đã lưu");

    await expect(area).toHaveCSS("font-size", "16px");
    await expect(area).toHaveCSS("line-height", "28px");
    await expect(area).toHaveCSS("height", "100px");
    await expect(area).toHaveCSS("min-height", "72px");
  });
});

test.describe("text taller than its rows", () => {
  test("scrolls inside it, which stays as tall, and the keyboard reaches its end", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/scrolls"));
    const { area } = partsOf(page, "Lời nhắn đã viết");

    await expect(area).toHaveCSS("height", "88px");
    expect(await scrollOf(area)).toStrictEqual({ down: true, sideways: false });

    await area.focus();
    await page.keyboard.press("PageDown");

    await expect
      .poll(async () => {
        const top = await area.evaluate((node: Element) => node.scrollTop);
        return top;
      })
      .toBeGreaterThan(0);
  });

  test("is dragged taller by its corner, and never wider", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/scrolls"));
    const { area } = partsOf(page, "Lời nhắn đã viết");

    await expect(area).toHaveCSS("resize", "vertical");
  });
});

test.describe("stacked accents", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`it is as tall as its rows and its padding make it, and its line holds the upper mark of Ễ, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "textarea/stacked-accents"));
      const { area } = partsOf(page, "ẤỄỖỰ ấễỗự");

      await expect(area).toHaveValue(/^ẤỄỖỰ ấễỗự: NGUYỄN ĐỖ\n/u);

      const measured = await measure(page, "ẤỄỖỰ ấễỗự", "ẤỄỖỰ");

      expect(measured.tall).toBe(measured.made);
      expect(measured.ink).toBeGreaterThan(measured.room - 4);
      expect(measured.ink).toBeLessThanOrEqual(measured.room);
    });
  }
});

test.describe("an edge that changes", () => {
  test("takes 150 ms, and no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/invalid"));
    const { area } = partsOf(page, "Message");

    await expect(area).toHaveCSS("transition-property", "border-color");
    await expect(area).toHaveCSS("transition-duration", "0.15s");

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(area).toHaveCSS("transition-duration", NO_TIME);
  });
});

test.describe("disabled", () => {
  test("the whole is dimmed to half, and takes no focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/disabled"));
    const { area, whole } = partsOf(page, "Ghi chú đã khóa");

    await pressTab(page);

    await expect(area).toBeDisabled();
    await expect(area).not.toBeFocused();
    await expect(whole).toHaveCSS("opacity", "0.5");
  });
});

test.describe("in forced colors", () => {
  test("the text area is drawn by its edge", async ({ page }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "textarea/empty"));
    const { area } = partsOf(page, "Ghi chú");

    await expect(area).toHaveCSS("border-top-width", "1px");
    await expect(area).toHaveCSS("border-top-style", "solid");
    await expect(area).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });
});

test.describe("long words", () => {
  test("the label, the description and the error wrap, and a link with no space breaks: nothing scrolls sideways", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/long-label"));
    const { area, label, whole } = partsOf(
      page,
      "Đường dẫn và ghi chú mà bạn muốn người nhận đọc trước khi mở tệp ghi âm",
    );

    const box = await whole.evaluate((node: Element) => ({
      clientWidth: node.clientWidth,
      error: node.lastElementChild?.getBoundingClientRect().height ?? 0,
      scrollWidth: node.scrollWidth,
    }));
    const labelBox = await label.boundingBox();

    expect(labelBox?.height).toBeGreaterThan(20);
    expect(box.error).toBeGreaterThan(20);
    expect(box.scrollWidth).toBe(box.clientWidth);
    expect(await scrollOf(area)).toStrictEqual({ down: true, sideways: false });
  });
});

test.describe("a label that is hidden", () => {
  test("still names the text area, takes no room, and leaves no gap above it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/label-hidden"));
    const { area, label, whole } = partsOf(page, "Comment");

    await expect(area).toHaveAccessibleName("Comment");

    const labelBox = await label.boundingBox();
    const tops = await whole.evaluate((node: Element) => [
      node.getBoundingClientRect().top,
      node.querySelector("textarea")?.getBoundingClientRect().top,
    ]);

    expect([labelBox?.width, labelBox?.height]).toStrictEqual([1, 1]);
    expect(tops[1]).toBe(tops[0]);
  });
});

test.describe("a word too long for its line", () => {
  test("breaks, in the label, the description and the error: the whole is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/long-word"));
    const whole = page
      .getByRole("textbox", {
        name: "GhiChúKhôngCóKhoảngTrắngNàoĐểXuốngDòngTrongThưMụcLưuTrữ",
      })
      .locator("xpath=..");
    const heights = await whole.evaluate((node: Element) =>
      ["label", "[id$='-description']", "[id$='-error']"].map(
        (part: string) =>
          node.querySelector(part)?.getBoundingClientRect().height ?? 0,
      ),
    );

    expect(await overflowOf(whole)).toBe(0);
    await expect(whole).toHaveCSS("width", "288px");
    expect(Math.min(...heights)).toBeGreaterThan(20);
  });
});

test.describe("in a form that the browser holds", () => {
  test("it holds its own value, which the form reads by its name when it is sent, and a reset puts its default value back", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "textarea/in-a-form"));
    const note = page.getByRole("textbox", { name: "Note" });

    await expect(note).toHaveValue("The first part is quiet.");

    await note.fill("Clear from minute five.");
    await page.getByRole("button", { name: "Save" }).click();

    await expect(
      page.getByText('Sent: {"note":"Clear from minute five."}'),
    ).toBeVisible();

    await page.getByRole("button", { name: "Reset" }).click();

    await expect(note).toHaveValue("The first part is quiet.");
  });
});
