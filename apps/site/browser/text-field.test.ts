/**
 * The contract of TextField, on the cases the site draws: what a person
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

/** What a test reads of a text field: the input a screen reader meets, its label, and the column that holds them. */
interface Parts {
  readonly field: Locator;
  readonly input: Locator;
  readonly label: Locator;
}

/** The parts of the field named `name`: the column is what holds the input. */
function partsOf(page: Page, name: string): Parts {
  const input = page.getByLabel(name, { exact: true });
  return {
    field: input.locator("xpath=.."),
    input,
    label: page.locator("label").filter({ hasText: name }),
  };
}

/** What a test measures of an input: its box, and the room its line gives the letters. */
interface Measured {
  /** How far the ink of the letters rises above their baseline, in px. */
  readonly ink: number;
  /** The box as its line, its padding and its edge make it, in px. */
  readonly made: number;
  /** How far the line reaches above the baseline, in px. */
  readonly room: number;
  /** The box as the browser draws it, in px. */
  readonly tall: number;
}

/**
 * The box of an input beside what its line and its padding make, and the
 * ink of `letters` in its font beside the room that its line gives them.
 */
async function measure(
  page: Page,
  name: string,
  letters: string,
): Promise<Measured> {
  const input = page.getByRole("textbox", { name });
  const measured = await input.evaluate((node: Element, text: string) => {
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
        line +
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

/** The color of the placeholder of the field named `name`, as the browser computes it. */
async function placeholderColorOf(page: Page, name: string): Promise<string> {
  const color = await page
    .getByRole("textbox", { name })
    .evaluate((node: Element) => getComputedStyle(node, "::placeholder").color);
  return color;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("empty, it is a text field named by its label, on card with an edge in input and a placeholder in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "text-field/empty"));
      const input = page.getByRole("textbox", { name: "Tên tệp" });

      await expect(input).toHaveValue("");
      await expect(input).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(input).toHaveCSS("border-top-width", "1px");
      await expect(input).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      expect(await placeholderColorOf(page, "Tên tệp")).toBe(
        await colorOf(page, "muted-foreground"),
      );
    });

    test("filled, its text is in foreground", async ({ page }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "text-field/filled"));
      const input = page.getByRole("textbox", { name: "Tên tệp đã lưu" });

      await expect(input).toHaveValue("bao-cao-thang-12.pdf");
      await expect(input).toHaveCSS("color", await colorOf(page, "foreground"));
    });

    test("invalid, its edge and its error are in destructive, and its description in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "text-field/invalid"));
      const input = page.getByRole("textbox", { name: "Email" });
      const destructive = await colorOf(page, "destructive");

      await expect(input).toHaveAttribute("aria-invalid", "true");
      await expect(input).toHaveAccessibleDescription(
        "We send the link to this address. This email address isn't valid.",
      );
      await expect(input).toHaveCSS("border-top-color", destructive);
      await expect(page.getByText("This email address isn't valid.")).toHaveCSS(
        "color",
        destructive,
      );
      await expect(
        page.getByText("We send the link to this address."),
      ).toHaveCSS("color", await colorOf(page, "muted-foreground"));
    });

    test("Tab moves focus to it, and shows the ring on its edge, 2 px wide", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "text-field/invalid"));
      const input = page.getByRole("textbox", { name: "Email" });

      await expect(input).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(input).toBeFocused();
      await expect(input).toHaveCSS("outline-style", "solid");
      await expect(input).toHaveCSS("outline-width", "2px");
      await expect(input).toHaveCSS("outline-offset", "-1px");
      await expect(input).toHaveCSS(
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
    await open(page, addressOf("jade", "light", "text-field/empty"));
    const { input, label } = partsOf(page, "Tên tệp");

    await label.click();

    await expect(input).toBeFocused();
    await expect(input).toHaveCSS("outline-style", "solid");
    await expect(input).toHaveCSS("outline-width", "2px");
  });
});

test.describe("typing", () => {
  test("shows what a person types, Vietnamese letters among them", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/empty"));
    const input = page.getByRole("textbox", { name: "Tên tệp" });

    await input.pressSequentially("Đỗ Ngữ.txt");

    await expect(input).toHaveValue("Đỗ Ngữ.txt");
  });
});

test.describe("its size", () => {
  test("the input is 40 px tall, with a corner of 12 px, and text of 14 px on a 24 px line at weight 400", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/filled"));
    const input = page.getByRole("textbox", { name: "Tên tệp đã lưu" });

    await expect(input).toHaveCSS("height", "40px");
    await expect(input).toHaveCSS("border-top-left-radius", "12px");
    await expect(input).toHaveCSS("padding-left", "12px");
    await expect(input).toHaveCSS("padding-right", "12px");
    await expect(input).toHaveCSS("font-size", "14px");
    await expect(input).toHaveCSS("line-height", "24px");
    await expect(input).toHaveCSS("font-weight", "400");
    await expect(input).toHaveCSS("font-family", TYPEFACE);
  });

  test("the label is 14 px on a 20 px line at weight 500, the description 2 px under it, and the input and the error 6 px apart from the words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/invalid"));
    const { field, input, label } = partsOf(page, "Email");
    const description = page.getByText("We send the link to this address.");
    const error = page.getByText("This email address isn't valid.");

    await expect(label).toHaveCSS("font-size", "14px");
    await expect(label).toHaveCSS("line-height", "20px");
    await expect(label).toHaveCSS("font-weight", "500");
    await expect(description).toHaveCSS("font-weight", "400");
    await expect(error).toHaveCSS("font-weight", "400");

    const gaps = await field.evaluate((node: Element) => {
      const text = node.firstElementChild?.getBoundingClientRect();
      const box = node.querySelector("input")?.getBoundingClientRect();
      const wrong = node
        .querySelector("[id$='-error']")
        ?.getBoundingClientRect();
      const [name, help] = [...(node.firstElementChild?.children ?? [])].map(
        (child: Element) => child.getBoundingClientRect(),
      );
      return {
        aboveTheInput: (box?.top ?? 0) - (text?.bottom ?? 0),
        underTheInput: (wrong?.top ?? 0) - (box?.bottom ?? 0),
        underTheLabel: (help?.top ?? 0) - (name?.bottom ?? 0),
      };
    });

    expect(gaps).toStrictEqual({
      aboveTheInput: 6,
      underTheInput: 6,
      underTheLabel: 2,
    });
    await expect(input).toHaveCSS("height", "40px");
  });

  test("the field is as wide as what holds it", async ({ page }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/empty"));
    const { field, input } = partsOf(page, "Tên tệp");

    const widths = await field.evaluate((node: Element) => [
      node.getBoundingClientRect().width,
      node.parentElement?.getBoundingClientRect().width,
      node.querySelector("input")?.getBoundingClientRect().width,
    ]);

    expect(widths).toStrictEqual([320, 320, 320]);
    await expect(input).toBeVisible();
  });

  test("on a coarse pointer the input is 44 px tall, with text of 16 px on a 28 px line @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/filled"));
    const input = page.getByRole("textbox", { name: "Tên tệp đã lưu" });

    await expect(input).toHaveCSS("height", "44px");
    await expect(input).toHaveCSS("font-size", "16px");
    await expect(input).toHaveCSS("line-height", "28px");
  });
});

test.describe("beside a button", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`two text fields and a button are as tall and level at the bottom, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(
        page,
        addressOf("jade", "light", "text-field/beside-a-button"),
      );
      await expect(
        page.getByRole("textbox", { name: "Written as" }),
      ).toBeVisible();

      const boxes = await page
        .locator("main")
        .locator("input, button")
        .evaluateAll((controls: readonly Element[]) =>
          controls.map((control: Element) => {
            const { bottom, height } = control.getBoundingClientRect();
            return { bottom, height };
          }),
        );
      const [first] = boxes;

      expect(boxes).toHaveLength(3);
      expect(boxes).toStrictEqual([first, first, first]);
    });
  }
});

test.describe("compact", () => {
  test("a text field is 36 px tall, with a corner of 10 px and the text of md", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/compact"));
    const input = page.locator("main input").first();

    await expect(input).toHaveCSS("height", "36px");
    await expect(input).toHaveCSS("border-top-left-radius", "10px");
    await expect(input).toHaveCSS("font-size", "14px");
    await expect(input).toHaveCSS("line-height", "24px");
  });

  for (const [pointer, tall] of [
    ["fine", 36],
    ["coarse @coarse", 44],
  ] as const) {
    test(`a text field, a select and a button are ${String(tall)} px tall and level, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "text-field/compact"));
      await expect(page.locator("main input").first()).toBeVisible();

      const boxes = await page
        .locator("main")
        .locator("input, button")
        .evaluateAll((controls: readonly Element[]) =>
          controls.map((control: Element) => {
            const { height, top } = control.getBoundingClientRect();
            return { height, top };
          }),
        );

      const [first] = boxes;

      expect(first?.height).toBe(tall);
      expect(boxes).toStrictEqual([first, first, first]);
    });
  }
});

test.describe("stacked accents", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`the input is as tall as its line and its padding make it, and its line holds the upper mark of Ễ, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(
        page,
        addressOf("jade", "light", "text-field/stacked-accents"),
      );
      const input = page.getByRole("textbox", { name: "ẤỄỖỰ ấễỗự" });

      await expect(input).toHaveValue("ẤỄỖỰ ấễỗự: NGUYỄN ĐỖ");

      const measured = await measure(page, "ẤỄỖỰ ấễỗự", "ẤỄỖỰ");

      expect(measured.tall).toBe(measured.made);
      expect(measured.ink).toBeGreaterThan(measured.room - 4);
      expect(measured.ink).toBeLessThanOrEqual(measured.room);
    });
  }

  test("the placeholder is cut at its sides alone, so that the upper mark of Ễ is whole: Chromium and WebKit cut it at a box as tall as its letters", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/stacked-accents"));
    const input = page.getByRole("textbox", { name: "Họ và tên" });

    const cut = await input.evaluate((node: Element) => {
      const style = getComputedStyle(node, "::placeholder");
      return [style.overflowX, style.overflowY];
    });

    await expect(input).toHaveAttribute("placeholder", "NGUYỄN THỊ ĐỖ QUYÊN");
    expect(cut).toStrictEqual(["clip", "visible"]);
    await expect(input).toHaveCSS("text-overflow", "ellipsis");
  });
});

test.describe("an edge that changes", () => {
  test("takes 150 ms, and no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/invalid"));
    const input = page.getByRole("textbox", { name: "Email" });

    await expect(input).toHaveCSS("transition-property", "border-color");
    await expect(input).toHaveCSS("transition-duration", "0.15s");

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(input).toHaveCSS("transition-duration", NO_TIME);
  });
});

test.describe("disabled", () => {
  test("the whole field is dimmed to half, and takes no focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/disabled"));
    const { field, input } = partsOf(page, "Tên tệp đã khóa");

    await pressTab(page);

    await expect(input).toBeDisabled();
    await expect(input).not.toBeFocused();
    await expect(field).toHaveCSS("opacity", "0.5");
  });
});

test.describe("in forced colors", () => {
  test("the input is drawn by its edge", async ({ page }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "text-field/empty"));
    const input = page.getByRole("textbox", { name: "Tên tệp" });

    await expect(input).toHaveCSS("border-top-width", "1px");
    await expect(input).toHaveCSS("border-top-style", "solid");
    await expect(input).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });
});

test.describe("long words", () => {
  test("the label, the description and the error wrap, and a value too long for the input ends in an ellipsis", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/long-label"));
    const { field, input, label } = partsOf(
      page,
      "Địa chỉ thư điện tử mà bạn muốn nhận đường dẫn đặt lại mật khẩu",
    );

    const box = await field.evaluate((node: Element) => {
      const within = node.querySelector("input");
      return {
        clientWidth: node.clientWidth,
        error: node.lastElementChild?.getBoundingClientRect().height ?? 0,
        scrollWidth: node.scrollWidth,
        valueOverflows: (within?.scrollWidth ?? 0) > (within?.clientWidth ?? 0),
      };
    });
    const labelBox = await label.boundingBox();

    expect(labelBox?.height).toBeGreaterThan(20);
    expect(box.error).toBeGreaterThan(20);
    expect(box.scrollWidth).toBe(box.clientWidth);
    expect(box.valueOverflows).toBe(true);
    await expect(input).toHaveCSS("text-overflow", "ellipsis");
    await expect(input).toHaveCSS("height", "40px");
  });
});

test.describe("a label that is hidden", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`still names the field, takes no room, and the field stands level with the button beside it, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "text-field/label-hidden"));
      const input = page.getByRole("searchbox", { name: "Search" });
      const label = page.locator("label").filter({ hasText: "Search" });

      await expect(input).toHaveAccessibleName("Search");

      const labelBox = await label.boundingBox();
      const tops = await input.evaluate((node: Element) => [
        node.parentElement?.getBoundingClientRect().top,
        node.getBoundingClientRect().top,
      ]);
      const boxes = await page
        .locator("main")
        .locator("input, button")
        .evaluateAll((controls: readonly Element[]) =>
          controls.map((control: Element) => {
            const { bottom, height } = control.getBoundingClientRect();
            return { bottom, height };
          }),
        );

      expect([labelBox?.width, labelBox?.height]).toStrictEqual([1, 1]);
      expect(tops[1]).toBe(tops[0]);
      expect(boxes).toHaveLength(2);
      expect(boxes[1]).toStrictEqual(boxes[0]);
    });
  }

  test("leaves the description at the top of the field, 6 px above the input, and the error under it", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "text-field/label-hidden-described"),
    );
    const input = page.getByRole("textbox", { name: "Tên giọng đọc" });
    const description = page.getByText(
      "Tên này hiện trong danh sách giọng của bạn.",
    );

    await expect(input).toHaveAccessibleDescription(
      "Tên này hiện trong danh sách giọng của bạn. Tên này đã có người dùng.",
    );
    await expect(description).toBeVisible();

    const places = await input.evaluate((node: Element) => {
      const whole = node.parentElement?.getBoundingClientRect();
      const help = node.parentElement
        ?.querySelector("[id$='-description']")
        ?.getBoundingClientRect();
      const wrong = node.parentElement
        ?.querySelector("[id$='-error']")
        ?.getBoundingClientRect();
      const box = node.getBoundingClientRect();
      return {
        aboveTheDescription: (help?.top ?? 0) - (whole?.top ?? 0),
        aboveTheInput: box.top - (help?.bottom ?? 0),
        underTheInput: (wrong?.top ?? 0) - box.bottom,
      };
    });

    expect(places).toStrictEqual({
      aboveTheDescription: 0,
      aboveTheInput: 6,
      underTheInput: 6,
    });
  });
});

/** A field of a type that the browser draws its own controls in, by its type and its name: of each type one is filled and one empty. */
const DRAWN_BY_THE_BROWSER = [
  ["number", "Số bản sao"],
  ["number", "Số trang"],
  ["date", "Ngày bắt đầu"],
  ["date", "Ngày kết thúc"],
  ["time", "Giờ hẹn"],
  ["time", "Giờ nhắc lại"],
] as const;

test.describe("a number, a date and a time", () => {
  for (const [type, name] of DRAWN_BY_THE_BROWSER) {
    for (const theme of ["teal", "jade", "violet"] as const) {
      test(`${theme}: of type ${type}, "${name}" is as tall as any text field, with the same text, on card edged in input`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, "light", `text-field/${type}`));
        const input = page.getByLabel(name, { exact: true });

        await expect(input).toHaveAttribute("type", type);
        await expect(input).toHaveCSS("height", "40px");
        await expect(input).toHaveCSS("font-size", "14px");
        await expect(input).toHaveCSS("line-height", "24px");
        await expect(input).toHaveCSS(
          "color",
          await colorOf(page, "foreground"),
        );
        await expect(input).toHaveCSS(
          "background-color",
          await colorOf(page, "card"),
        );
        await expect(input).toHaveCSS(
          "border-top-color",
          await colorOf(page, "input"),
        );
      });
    }

    test(`of type ${type}, "${name}" is 44 px tall with text of 16 px on a 28 px line on a coarse pointer, and as wide as its column @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `text-field/${type}`));
      const input = page.getByLabel(name, { exact: true });

      await expect(input).toHaveCSS("height", "44px");
      await expect(input).toHaveCSS("font-size", "16px");
      await expect(input).toHaveCSS("line-height", "28px");

      const widths = await input.evaluate((node: Element) => [
        node.getBoundingClientRect().width,
        node.parentElement?.getBoundingClientRect().width,
      ]);

      expect(widths[0]).toBe(widths[1]);
    });
  }

  test("a number is a spin button, which the arrows of the keyboard count up and down", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/number"));
    const input = page.getByRole("spinbutton", { name: "Số bản sao" });

    await input.focus();
    await page.keyboard.press("ArrowUp");

    await expect(input).toHaveValue("13");

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");

    await expect(input).toHaveValue("11");
  });

  test("a date and a time hold what a person types, as the value a form sends", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/date"));
    const date = page.getByLabel("Ngày kết thúc", { exact: true });

    await date.fill("2027-01-15");

    await expect(date).toHaveValue("2027-01-15");

    await open(page, addressOf("jade", "light", "text-field/time"));
    const time = page.getByLabel("Giờ nhắc lại", { exact: true });

    await time.fill("14:05");

    await expect(time).toHaveValue("14:05");
  });
});

test.describe("a word too long for its line", () => {
  test("breaks, in the label, the description and the error: the field is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/long-word"));
    const { field, label } = partsOf(
      page,
      "TênTệpKhôngCóKhoảngTrắngNàoĐểXuốngDòngTrongThưMụcLưuTrữ",
    );
    const heights = await field.evaluate((node: Element) =>
      ["label", "[id$='-description']", "[id$='-error']"].map(
        (part: string) =>
          node.querySelector(part)?.getBoundingClientRect().height ?? 0,
      ),
    );

    expect(await overflowOf(field)).toBe(0);
    await expect(field).toHaveCSS("width", "288px");
    await expect(label).toBeVisible();
    expect(Math.min(...heights)).toBeGreaterThan(20);
  });
});

test.describe("in a form that the browser holds", () => {
  test("it holds its own value, which the form reads by its name when it is sent, and a reset puts its default value back", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/in-a-form"));
    const name = page.getByRole("textbox", { name: "Name" });
    const email = page.getByRole("textbox", { name: "Email" });

    await expect(name).toHaveValue("Sam");
    await expect(page.getByText("Nothing sent yet.")).toBeVisible();

    await name.fill("Lan");
    await email.fill("lan@example.com");
    await page.getByRole("button", { name: "Save" }).click();

    await expect(
      page.getByText('Sent: {"name":"Lan","email":"lan@example.com"}'),
    ).toBeVisible();

    await page.getByRole("button", { name: "Reset" }).click();

    await expect(name).toHaveValue("Sam");
    await expect(email).toHaveValue("");
  });
});

/** The heights of what stands in the box of the field on the page, and of the box itself, in px. */
async function heightsIn(page: Page): Promise<readonly number[]> {
  const box = page.locator("[data-part='control']");
  const heights = await Promise.all(
    [box, box.getByRole("button")].map(async (part: Readonly<Locator>) => {
      const height = await part.evaluate(
        (node: Element) => node.getBoundingClientRect().height,
      );
      return height;
    }),
  );
  return heights;
}

test.describe("with something beside its text", () => {
  for (const [theme, scheme] of PAGES) {
    test(`${theme} ${scheme}: its box has the edge, the ring and the error, and a prefix is in muted-foreground`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "text-field/affixed-invalid"));
      const box = page.locator("[data-part='control']");

      await expect(page.getByRole("textbox")).toHaveAccessibleDescription(
        "ĐỖ@ .vn Địa chỉ này đã có người dùng.",
      );
      await expect(box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
      await expect(page.getByText("ĐỖ@")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await pressTab(page);
      await expect(page.getByRole("textbox")).toBeFocused();
      await expect(box).toHaveCSS("outline-width", "2px");
      await expect(box).toHaveCSS("outline-color", await colorOf(page, "ring"));
    });
  }

  for (const [name, heights] of [
    ["affixed", [40, 32]],
    ["affixed-compact", [36, 28]],
  ] as const) {
    test(`${name}: it and its button are ${heights.join(" and ")} px tall`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `text-field/${name}`));

      expect(await heightsIn(page)).toEqual(heights);
    });

    test(`${name}: it and its button are 44 px tall on a coarse pointer @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `text-field/${name}`));

      expect(await heightsIn(page)).toEqual([44, 44]);
    });
  }

  test("a finger on the edge of its box gives its input the focus @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/affixed"));

    const edge = await page
      .locator("[data-part='control']")
      .evaluate((node: Element) => {
        const { left, top } = node.getBoundingClientRect();
        // Half a pixel in from the top: on the edge, outside the input.
        return { across: left + 100, down: top + 0.5 };
      });
    await page.touchscreen.tap(edge.across, edge.down);

    await expect(page.getByRole("textbox")).toBeFocused();
  });

  test("a press on the icon or on the prefix gives its input the focus, and Tab then goes to its button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/affixed"));
    const input = page.getByRole("textbox");

    await page.getByText("ĐỖ@").click({ force: true });
    await expect(input).toBeFocused();
    await pressTab(page);

    await expect(page.getByRole("button")).toBeFocused();
  });

  test("the marks over the letters of a prefix are whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "text-field/affixed-compact"));
    const { ink, made, room, tall } = await measure(
      page,
      "Địa chỉ, ô nhỏ",
      "ẤỄỖỰ",
    );

    expect(room).toBeGreaterThanOrEqual(ink);
    expect(tall).toBe(made);
  });
});
