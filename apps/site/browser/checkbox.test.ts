/**
 * The contract of Checkbox and of CheckboxGroup, on the cases the site
 * draws: what a person and a screen reader meet, whatever binding drew
 * them.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  TYPEFACE,
  checkByKey,
  forceColors,
  pressTab,
} from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  overflowOf,
  test,
  tintOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of a checkbox: the control a screen reader meets, and what a person sees of it. */
interface Parts {
  /** The box that is drawn for the checkbox. */
  readonly box: Locator;
  readonly checkbox: Locator;
  /** The label that holds the checkbox: its line. */
  readonly line: Locator;
  /** The mark in the box, in the page while the box is checked, or mixed. */
  readonly mark: Locator;
}

/** The parts of the checkbox named `name`: its line is the label that holds it, and its box the first thing drawn in it. */
function partsOf(page: Page, name: string): Parts {
  const checkbox = page.getByRole("checkbox", { exact: true, name });
  const line = checkbox.locator("xpath=..");
  const box = line.locator("> span").first();
  return { box, checkbox, line, mark: box.locator("> span") };
}

/** The group of checkboxes named `name`. */
function groupOf(page: Page, name: string): Locator {
  return page.getByRole("group", { exact: true, name });
}

/** Where something is drawn in the page, in px. */
interface Box {
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
}

/** The box of what `locator` finds, which is in the page. */
async function boxOf(locator: Readonly<Locator>): Promise<Box> {
  const box = await locator.evaluate((node: Element): Box => {
    const { height, left, top, width } = node.getBoundingClientRect();
    return { height, left, top, width };
  });
  return box;
}

/** What the form of the page holds, each name with its value. */
async function heldByForm(page: Page): Promise<unknown> {
  const entries = await page.evaluate(() => [
    ...new FormData(document.querySelector("form") ?? undefined).entries(),
  ]);
  return entries;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("empty, its box is in card edged in input, with no mark, and checked, in primary with a check in primary-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/group"));
      const empty = partsOf(page, "Someone listens for the first time");
      const held = partsOf(page, "A voice is ready");

      await expect(empty.checkbox).not.toBeChecked();
      await expect(empty.box).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(empty.box).toHaveCSS("border-top-width", "1px");
      await expect(empty.box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(empty.mark).toBeHidden();

      await expect(held.checkbox).toBeChecked();
      await expect(held.box).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(held.box).toHaveCSS("border-top-color", TRANSPARENT);
      await expect(held.mark).toBeVisible();
      await expect(held.mark.locator("svg")).toHaveCSS(
        "stroke",
        await colorOf(page, "primary-foreground"),
      );
    });

    test("mixed, its box is in primary with a line in primary-foreground, and its input is neither checked nor empty", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/mixed"));
      const { box, checkbox, mark } = partsOf(page, "Tất cả các chương");

      await expect(checkbox).toBeChecked({ indeterminate: true });
      await expect(box).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(box).toHaveCSS("border-top-color", TRANSPARENT);
      await expect(mark).toBeVisible();
      await expect(mark.locator("path")).toHaveAttribute("d", "M4 8h8");
      await expect(mark.locator("svg")).toHaveCSS(
        "stroke",
        await colorOf(page, "primary-foreground"),
      );
    });

    test("hovered anywhere on its line, an empty box takes the fill of accent, and a checked or a mixed one primary at 90%", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/unchecked"));
      const empty = partsOf(page, "Nhớ thiết bị này");

      await page.getByText("Nhớ thiết bị này").hover();

      await expect(empty.box).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );

      await open(page, addressOf(theme, scheme, "checkbox/checked"));
      const held = partsOf(page, "Gửi email khi giọng đọc sẵn sàng");

      await page.getByText("Gửi email khi giọng đọc sẵn sàng").hover();

      await expect(held.box).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 90),
      );

      await open(page, addressOf(theme, scheme, "checkbox/mixed"));
      const mixed = partsOf(page, "Tất cả các chương");

      await mixed.line.hover();

      await expect(mixed.box).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 90),
      );
    });

    test("Tab moves focus to it, and shows the ring around the box, 2 px wide and 2 px away", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/unchecked"));
      const { box, checkbox, line } = partsOf(page, "Nhớ thiết bị này");

      await expect(box).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(checkbox).toBeFocused();
      await expect(box).toHaveCSS("outline-style", "solid");
      await expect(box).toHaveCSS("outline-width", "2px");
      await expect(box).toHaveCSS("outline-offset", "2px");
      await expect(box).toHaveCSS("outline-color", await colorOf(page, "ring"));
      await expect(line).toHaveCSS("outline-style", "none");
    });

    test("invalid, its empty box is edged in destructive, with the error in destructive under its words, until a person checks it", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/invalid"));
      const { box, checkbox, line } = partsOf(
        page,
        "I agree to the terms of use",
      );
      const error = page.getByText("Agree to the terms to go on.");

      await expect(checkbox).toHaveAttribute("aria-invalid", "true");
      await expect(checkbox).toHaveAccessibleDescription(
        "Agree to the terms to go on.",
      );
      await expect(error).toHaveCSS(
        "color",
        await colorOf(page, "destructive"),
      );
      await expect(box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
      await expect(box).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );

      await line.click();

      await expect(checkbox).not.toHaveAttribute("aria-invalid");
      await expect(error).toHaveCount(0);
      await expect(box).toHaveCSS("border-top-color", TRANSPARENT);
    });

    test("in an invalid group, each checkbox says that it is invalid and is described by the group's error, each empty box is edged in destructive, and one that is checked is filled, with no such edge", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "checkbox/group-invalid"));
      const group = groupOf(page, "Gửi email cho tôi khi");
      const first = partsOf(page, "Giọng đọc đã sẵn sàng");
      const last = partsOf(page, "Sắp hết ký tự");

      await expect(group).not.toHaveAttribute("aria-invalid");
      await expect(group).toHaveAccessibleDescription(
        "Hãy chọn ít nhất một mục.",
      );
      await expect(first.checkbox).toHaveAttribute("aria-invalid", "true");
      await expect(last.checkbox).toHaveAccessibleDescription(
        "Khi còn dưới một nghìn ký tự. Hãy chọn ít nhất một mục.",
      );
      await expect(page.getByText("Hãy chọn ít nhất một mục.")).toHaveCSS(
        "color",
        await colorOf(page, "destructive"),
      );
      await expect(first.box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
      await expect(last.box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );

      await first.line.click();
      await page.mouse.move(0, 0);

      await expect(first.box).toHaveCSS("border-top-color", TRANSPARENT);
      await expect(first.box).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(last.box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
    });
  });
}

test.describe("what a screen reader meets", () => {
  test("a native checkbox named by its label alone and described by its description, as the server drew it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/with-description"));
    const { checkbox, line } = partsOf(page, "Remember this device");

    await expect(checkbox).toHaveJSProperty("type", "checkbox");
    await expect(checkbox).not.toBeChecked();
    await expect(checkbox).toHaveAccessibleDescription(
      "You won't need the code next time.",
    );
    await expect(line).toHaveJSProperty("tagName", "LABEL");
  });

  test("a fieldset that is a group, named by its label and described by its description, and a checkbox for each choice, named by its label alone and described by its own description, then by the group's", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group"));
    const group = groupOf(page, "Email me when");

    await expect(group).toHaveJSProperty("tagName", "FIELDSET");
    await expect(group).toHaveAccessibleDescription(
      "You can change this at any time.",
    );
    await expect(group.getByRole("checkbox")).toHaveCount(3);
    await expect(group.getByRole("checkbox", { checked: true })).toHaveCount(2);
    await expect(
      partsOf(page, "My characters run low").checkbox,
    ).toHaveAccessibleDescription(
      "Under a thousand characters. You can change this at any time.",
    );
  });
});

test.describe("by a press and by the keys", () => {
  test("a press on its words checks it, and the next clears it, and its mark comes and goes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/with-description"));
    const { checkbox, mark } = partsOf(page, "Remember this device");

    await page.getByText("You won't need the code next time.").click();

    await expect(checkbox).toBeChecked();
    await expect(mark).toBeVisible();

    await page.getByText("Remember this device").click();

    await expect(checkbox).not.toBeChecked();
    await expect(mark).toBeHidden();
  });

  test("a press at the end of its line checks it too: the line is as wide as what holds it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/unchecked"));
    const { checkbox, line } = partsOf(page, "Nhớ thiết bị này");
    const box = await boxOf(line);
    const holder = await boxOf(line.locator("xpath=.."));

    expect(box.width).toBe(holder.width);

    await page.mouse.click(box.left + box.width - 4, box.top + box.height - 4);

    await expect(checkbox).toBeChecked();
  });

  test("Space checks it and clears it, and Enter does not", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/unchecked"));
    const { box, checkbox } = partsOf(page, "Nhớ thiết bị này");

    await pressTab(page);
    await page.keyboard.press("Enter");

    await expect(checkbox).not.toBeChecked();

    await page.keyboard.press(" ");

    await expect(checkbox).toBeChecked();
    await expect(box).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );

    await page.keyboard.press(" ");

    await expect(checkbox).not.toBeChecked();
    await expect(checkbox).toBeFocused();
  });

  test("a mixed checkbox becomes checked at a press, with a check for its line", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/mixed"));
    const { checkbox, line, mark } = partsOf(page, "Tất cả các chương");

    await line.click();

    await expect(checkbox).toBeChecked();
    await expect(mark.locator("path")).toHaveAttribute("d", "m3.5 8.5 3 3 6-7");
  });

  test("in a group each checkbox is a stop for Tab, in their order, and the arrows move nothing", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group"));
    const first = partsOf(page, "A voice is ready");
    const second = partsOf(page, "Someone listens for the first time");

    await pressTab(page);

    await expect(first.checkbox).toBeFocused();

    await page.keyboard.press("ArrowDown");

    await expect(first.checkbox).toBeFocused();

    await pressTab(page);
    await page.keyboard.press(" ");

    await expect(second.checkbox).toBeFocused();
    await expect(second.checkbox).toBeChecked();
    await expect(first.checkbox).toBeChecked();
  });

  test("a checkbox for all of a group is mixed while some are checked, checks them all at a press, and none at the next", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/select-all"));
    const all = partsOf(page, "All chapters");
    const chapters = groupOf(page, "Chapters").getByRole("checkbox");

    await expect(all.checkbox).toBeChecked({ indeterminate: true });
    await expect(chapters).toHaveCount(3);

    await all.line.click();

    await expect(all.checkbox).toBeChecked();
    await expect(
      groupOf(page, "Chapters").getByRole("checkbox", { checked: true }),
    ).toHaveCount(3);

    await all.line.click();

    await expect(all.checkbox).not.toBeChecked();
    await expect(all.checkbox).not.toBeChecked({ indeterminate: true });
    await expect(
      groupOf(page, "Chapters").getByRole("checkbox", { checked: true }),
    ).toHaveCount(0);

    await partsOf(page, "Chapter 2").line.click();

    await expect(all.checkbox).toBeChecked({ indeterminate: true });
    await expect(all.mark.locator("path")).toHaveAttribute("d", "M4 8h8");
  });
});

test.describe("its measures", () => {
  test("the box is 16 px with a corner of 4 px, level with the first line of its label and 10 px before it, and the mark 16 px over it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group"));
    const { box, mark } = partsOf(page, "My characters run low");
    const label = page.getByText("My characters run low");

    await expect(box).toHaveCSS("width", "16px");
    await expect(box).toHaveCSS("height", "16px");
    await expect(box).toHaveCSS("border-top-left-radius", "4px");
    await expect(box).toHaveCSS("border-bottom-right-radius", "4px");

    const drawn = await boxOf(box);
    const words = await boxOf(label);
    const line = await boxOf(mark);

    expect(drawn.top + drawn.height / 2).toBe(words.top + words.height / 2);
    expect(words.left - (drawn.left + drawn.width)).toBe(10);
    expect(line).toStrictEqual(drawn);
  });

  test("a checkbox of one line is 32 px tall, and in a group the next starts where it ends, each as wide as the group", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group"));
    const first = await boxOf(partsOf(page, "A voice is ready").line);
    const second = await boxOf(
      partsOf(page, "Someone listens for the first time").line,
    );
    const whole = await boxOf(groupOf(page, "Email me when"));

    expect(first.height).toBe(32);
    expect(second.top).toBe(first.top + first.height);
    expect(first.width).toBe(whole.width);
  });

  test("the label is 14 px on a 20 px line at weight 500, and the description 2 px under it at 400 in muted-foreground", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/with-description"));
    const label = page.getByText("Remember this device");
    const description = page.getByText("You won't need the code next time.");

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

    const above = await boxOf(label);
    const under = await boxOf(description);

    expect(under.top - (above.top + above.height)).toBe(2);
  });

  test("the error of a checkbox is 2 px under its words, at weight 400, and that of a group 6 px under its checkboxes, which are 6 px under its words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/stacked-accents"));
    const description = await boxOf(
      page.getByText("Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."),
    );
    const error = page.getByText("CHƯA ĐƯỢC: hãy thử lại ở MỤC ẤY.");
    const under = await boxOf(error);

    await expect(error).toHaveCSS("font-weight", "400");
    expect(under.top - (description.top + description.height)).toBe(2);

    const words = await boxOf(
      page.getByText("Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ.", { exact: true }),
    );
    const first = await boxOf(partsOf(page, "TỰ ĐỘNG lưu").line);
    const last = await boxOf(partsOf(page, "HỖ TRỢ trả lời").line);
    const wrong = await boxOf(
      page.getByText("CHƯA ĐƯỢC: hãy chọn ít nhất MỘT MỤC."),
    );

    await expect(page.getByText("ẤỄỖỰ ấễỗự: gửi email khi")).toHaveCSS(
      "font-weight",
      "500",
    );
    expect(first.top - (words.top + words.height)).toBe(6);
    expect(wrong.top - (last.top + last.height)).toBe(6);
  });

  test("on a coarse pointer a checkbox of one line is 44 px tall, alone and in a group @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/unchecked"));

    await expect(partsOf(page, "Nhớ thiết bị này").line).toHaveCSS(
      "height",
      "44px",
    );

    await open(page, addressOf("jade", "light", "checkbox/group"));

    await expect(partsOf(page, "A voice is ready").line).toHaveCSS(
      "height",
      "44px",
    );
  });
});

test.describe("in a form", () => {
  test("the form holds a checked checkbox under its name, and each checked choice of a group under the group's, and no longer one that is cleared", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/in-a-form"));

    expect(await heldByForm(page)).toStrictEqual([
      ["ban-tin", "on"],
      ["email", "san-sang"],
      ["email", "het"],
    ]);

    await partsOf(page, "Nhận bản tin hằng tuần").line.click();
    await partsOf(page, "Có người nghe lần đầu").line.click();

    expect(await heldByForm(page)).toStrictEqual([
      ["email", "san-sang"],
      ["email", "nghe"],
      ["email", "het"],
    ]);
  });

  test("required, holds the form back at the first choice of a group while none is checked, then at the checkbox, and lets it go once both are", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/required"));
    const listen = partsOf(page, "Listen");
    const download = partsOf(page, "Download");
    const agreed = partsOf(page, "I agree to the terms of use");
    const send = page.getByRole("button", { name: "Share the voice" });

    await expect(listen.checkbox).toHaveJSProperty("required", true);
    await expect(download.checkbox).toHaveJSProperty("required", true);
    await expect(agreed.checkbox).toHaveJSProperty("required", true);
    await expect(listen.box).toHaveCSS(
      "border-top-color",
      await colorOf(page, "input"),
    );

    await send.click();

    await expect(listen.checkbox).toBeFocused();
    expect(new URL(page.url()).search).toBe("");

    await checkByKey(download.checkbox);

    await expect(listen.checkbox).toHaveJSProperty("required", false);
    await expect(download.checkbox).toHaveJSProperty("required", false);

    await send.click();

    await expect(agreed.checkbox).toBeFocused();
    expect(new URL(page.url()).search).toBe("");

    await checkByKey(agreed.checkbox);
    await send.click();

    await expect(page).toHaveURL(/\?uses=download&agreed=on#props$/u);
  });
});

test.describe("busy and disabled", () => {
  test("a busy checkbox reads as disabled, is dimmed to half, takes the focus and no pointer, and Space does not clear it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/checked-busy"));
    const { box, checkbox, line } = partsOf(page, "Sao lưu tự động");

    await pressTab(page);
    await page.keyboard.press(" ");

    await expect(checkbox).toBeFocused();
    await expect(checkbox).toHaveAttribute("aria-disabled", "true");
    await expect(checkbox).toBeChecked();
    await expect(line).toHaveCSS("opacity", "0.5");
    await expect(line).toHaveCSS("pointer-events", "none");
    await expect(box).toHaveCSS("outline-style", "solid");
  });

  test("a checkbox is busy while its change is saved: it shows what was chosen, and takes the next press once it is saved", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/saving"));
    const { checkbox, line } = partsOf(page, "Chapter 1 is proofread");

    await pressTab(page);
    await page.keyboard.press(" ");

    await expect(checkbox).toBeChecked();
    await expect(checkbox).toHaveAttribute("aria-disabled", "true");
    await expect(checkbox).toBeFocused();

    await page.keyboard.press(" ");

    await expect(checkbox).toBeChecked();

    await page.getByRole("button", { name: "Finish saving" }).click();

    await expect(checkbox).not.toHaveAttribute("aria-disabled");
    await expect(line).toHaveCSS("opacity", "1");
  });

  for (const [address, name, mixed] of [
    ["checkbox/mixed-disabled", "Tất cả các tệp", true],
    ["checkbox/checked-disabled", "Đồng bộ qua mạng di động", false],
  ] as const) {
    test(`${address} is dimmed to half, keeps its fill and its mark, and takes no focus and no pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", address));
      const { box, checkbox, line, mark } = partsOf(page, name);

      await pressTab(page);

      await expect(checkbox).toBeDisabled();
      await expect(checkbox).not.toBeFocused();
      await expect(checkbox).toHaveJSProperty("indeterminate", mixed);
      await expect(line).toHaveCSS("opacity", "0.5");
      await expect(line).toHaveCSS("pointer-events", "none");
      await expect(mark).toBeVisible();
      await expect(box).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
    });
  }

  test("a busy group dims its words and each checkbox to half, once, and each checkbox keeps its place in the order of Tab", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group-busy"));
    const group = groupOf(page, "Báo cho tôi khi");
    const first = partsOf(page, "Giọng đọc đã sẵn sàng");
    const second = partsOf(page, "Có người nghe lần đầu");

    await expect(group).toHaveJSProperty("disabled", false);
    await expect(group).toHaveAttribute("aria-disabled", "true");
    await expect(group).toHaveCSS("opacity", "1");
    await expect(page.getByText("Báo cho tôi khi")).toHaveCSS("opacity", "0.5");
    await expect(page.getByText("Bạn đổi lại được bất cứ lúc nào.")).toHaveCSS(
      "opacity",
      "0.5",
    );
    await expect(page.getByText("Chưa lưu được lần trước.")).toHaveCSS(
      "opacity",
      "0.5",
    );
    await expect(first.line).toHaveCSS("opacity", "0.5");
    await expect(first.checkbox).toHaveAttribute("aria-disabled", "true");

    await pressTab(page);
    await pressTab(page);
    await page.keyboard.press(" ");

    await expect(second.checkbox).toBeFocused();
    await expect(second.checkbox).not.toBeChecked();
  });

  test("a disabled group dims its words and each checkbox to half, once, and no checkbox takes the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group-disabled"));
    const group = groupOf(page, "Nhắn cho tôi khi");
    const { checkbox, line } = partsOf(page, "Có người nghe lần đầu");

    await pressTab(page);

    await expect(group).toHaveJSProperty("disabled", true);
    await expect(group).toHaveCSS("opacity", "1");
    await expect(page.getByText("Nhắn cho tôi khi")).toHaveCSS(
      "opacity",
      "0.5",
    );
    await expect(page.getByText("Giọng đọc này đã khóa.")).toHaveCSS(
      "opacity",
      "0.5",
    );
    await expect(line).toHaveCSS("opacity", "0.5");
    await expect(checkbox).toBeDisabled();
    await expect(checkbox).toBeChecked();
    await expect(group.locator(":focus")).toHaveCount(0);
  });

  test("one choice of a group that is disabled is dimmed alone, and takes no press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/disabled"));
    const off = partsOf(page, "Change it");
    const on = partsOf(page, "Download");

    await expect(off.checkbox).toBeDisabled();
    await expect(off.line).toHaveCSS("opacity", "0.5");
    await expect(off.line).toHaveCSS("pointer-events", "none");
    await expect(on.line).toHaveCSS("opacity", "1");
    await expect(page.getByText("People with the link can")).toHaveCSS(
      "opacity",
      "1",
    );
  });
});

test.describe("in forced colors", () => {
  test("a checked box and a mixed one are drawn by their edge, with a mark that an empty box does not have", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/group"));
    const held = partsOf(page, "A voice is ready");
    const empty = partsOf(page, "Someone listens for the first time");

    await expect(held.box).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(held.box).toHaveCSS("border-top-width", "1px");
    await expect(held.box).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(held.mark).toBeVisible();
    await expect(held.mark.locator("svg")).toHaveCSS(
      "stroke",
      await held.line.evaluate((node: Element) => getComputedStyle(node).color),
    );
    await expect(empty.mark).toBeHidden();

    await open(page, addressOf("jade", "light", "checkbox/mixed"));
    const mixed = partsOf(page, "Tất cả các chương");

    await expect(mixed.box).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(mixed.mark).toBeVisible();
  });
});

test.describe("a fill that changes", () => {
  test("takes 150 ms, gives nothing under a press, and takes no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/unchecked"));
    const { box, line } = partsOf(page, "Nhớ thiết bị này");

    await expect(box).toHaveCSS("transition-duration", "0.15s, 0.15s");
    await expect(box).toHaveCSS(
      "transition-property",
      "background-color, border-color",
    );

    await line.hover();
    await page.mouse.down();

    await expect(box).toHaveCSS("scale", "none");

    await page.mouse.up();
    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(box).toHaveCSS("transition-duration", NO_TIME);
  });
});

test.describe("long words", () => {
  test("every word wraps, a link with no space breaks, the box keeps its size, and nothing scrolls sideways", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/long-label"));
    const alone = partsOf(
      page,
      "Gửi email cho tôi mỗi khi một giọng đọc mới đã sẵn sàng để nghe",
    );
    const link = partsOf(
      page,
      "https://vidu.example.vn/mot-duong-dan-rat-dai-khong-co-khoang-trang-nao",
    );

    const sizes = await Promise.all(
      [alone.line, link.line].map(async (line: Readonly<Locator>) => {
        const size = await line.evaluate((node: Element) => ({
          clientWidth: node.clientWidth,
          height: node.getBoundingClientRect().height,
          scrollWidth: node.scrollWidth,
        }));
        return size;
      }),
    );

    expect(sizes[0]?.height).toBeGreaterThan(100);
    expect(sizes[0]?.scrollWidth).toBe(sizes[0]?.clientWidth);
    expect(sizes[1]?.height).toBeGreaterThan(32);
    expect(sizes[1]?.scrollWidth).toBe(sizes[1]?.clientWidth);
    await expect(alone.box).toHaveCSS("width", "16px");
    await expect(alone.box).toHaveCSS("height", "16px");
    await expect(link.box).toHaveCSS("width", "16px");

    const drawn = await boxOf(alone.box);
    const line = await boxOf(alone.line);

    expect(drawn.top - line.top).toBe(8);
  });
});

test.describe("a label that is hidden", () => {
  test("still names the group, takes no room, and leaves no gap above the checkboxes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/select-all"));
    const group = groupOf(page, "Chapters");
    const whole = await boxOf(group);
    const first = await boxOf(partsOf(page, "Chapter 1").line);
    const all = await boxOf(partsOf(page, "All chapters").box);
    const one = await boxOf(partsOf(page, "Chapter 1").box);

    await expect(group.getByText("Chapters", { exact: true })).toHaveCSS(
      "position",
      "absolute",
    );
    expect(first.top).toBe(whole.top);
    expect(one.left - all.left).toBe(26);
  });
});

/** How far the box stands from each side of its line, and the size of the line, in px. */
async function squareOf(page: Page, name: string): Promise<unknown> {
  const { box, line } = partsOf(page, name);
  const whole = await boxOf(line);
  const drawn = await boxOf(box);
  return {
    end: whole.left + whole.width - (drawn.left + drawn.width),
    height: whole.height,
    start: drawn.left - whole.left,
    top: drawn.top - whole.top,
    width: whole.width,
  };
}

test.describe("a checkbox whose label is hidden", () => {
  test("is a square of 32 px with the box in its middle, named by its label, and a press at its corner checks it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/label-hidden"));
    const { checkbox, line } = partsOf(page, "Select The kiln");

    expect(await squareOf(page, "Select The kiln")).toStrictEqual({
      end: 8,
      height: 32,
      start: 8,
      top: 8,
      width: 32,
    });

    const whole = await boxOf(line);
    await page.mouse.click(whole.left + 1, whole.top + 1);

    await expect(checkbox).toBeChecked();
  });

  test("on a coarse pointer is a square of 44 px @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/label-hidden"));

    expect(await squareOf(page, "Select The kiln")).toStrictEqual({
      end: 14,
      height: 44,
      start: 14,
      top: 14,
      width: 44,
    });
  });

  test("keeps its box where it is beside its description and its error, which stand 10 px after it, level with it", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "checkbox/label-hidden-states"),
    );
    const { box, line } = partsOf(page, "Chọn chương năm");
    const drawn = await boxOf(box);
    const whole = await boxOf(line);
    const words = await boxOf(page.getByText("Ấn giữ để nghe lại"));

    expect(drawn.left - whole.left).toBe(8);
    expect(drawn.top - whole.top).toBe(8);
    expect(words.left - (drawn.left + drawn.width)).toBe(10);
    expect(words.top - whole.top).toBe(6);
  });
});

test.describe("its page of the docs", () => {
  test("says that it is the browser's own element, written with props, though its entry hands on two components", async ({
    page,
  }: Fixtures) => {
    await open(page, "/jade/docs/components/checkbox");
    const facts = page.locator("dl").first();

    await expect(facts.locator("div").nth(0)).toHaveText(
      /Built on\s*The browser’s own element/u,
    );
    await expect(facts.locator("div").nth(1)).toHaveText(
      /Written with\s*Props/u,
    );
  });
});

test.describe("a word too long for its line", () => {
  test("breaks, in the label, the description and the error of a group: the group is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "checkbox/long-word"));
    const group = groupOf(
      page,
      "NhữngLúcMàBạnMuốnChúngTôiGửiEmailChoBạnTrongTuầnNày",
    );
    const heights = await group.evaluate((node: Element) =>
      ["[id$='-label']", "[id$='-description']", "[id$='-error']"].map(
        (part: string) =>
          node.querySelector(part)?.getBoundingClientRect().height ?? 0,
      ),
    );

    expect(await overflowOf(group)).toBe(0);
    await expect(group).toHaveCSS("width", "232px");
    expect(Math.min(...heights)).toBeGreaterThan(20);
  });
});
