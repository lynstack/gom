/**
 * The contract of RadioGroup, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, forceColors, pressTab } from "./engines.ts";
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

/** What a test reads of one choice: the radio button a screen reader meets, and what a person sees of it. */
interface Choice {
  /** The circle that is drawn for the radio button. */
  readonly circle: Locator;
  /** The dot in the circle, in the page while the choice holds. */
  readonly dot: Locator;
  /** The label that holds the radio button: the line, or the card. */
  readonly item: Locator;
  readonly radio: Locator;
}

/** The radio group named `name`. */
function groupOf(page: Page, name: string): Locator {
  return page.getByRole("radiogroup", { exact: true, name });
}

/** The choice named `name` of `group`: its item is the label that holds its radio button, and its circle the first thing drawn in it. */
function choiceOf(group: Readonly<Locator>, name: string): Choice {
  const radio = group.getByRole("radio", { exact: true, name });
  const item = radio.locator("xpath=..");
  const circle = item.locator("> span").first();
  return { circle, dot: circle.locator("> span"), item, radio };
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

const TRANSPARENT = "rgba(0, 0, 0, 0)";

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("in a list, an empty circle is in card edged in input, and the one that holds is in primary with a dot in primary-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/chosen"));
      const group = groupOf(page, "Ai được xem");
      const empty = choiceOf(group, "Mọi người");
      const held = choiceOf(group, "Người có đường dẫn");

      await expect(empty.radio).not.toBeChecked();
      await expect(empty.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(empty.circle).toHaveCSS("border-top-width", "1px");
      await expect(empty.circle).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(empty.dot).toBeHidden();

      await expect(held.radio).toBeChecked();
      await expect(held.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
      await expect(held.circle).toHaveCSS("border-top-color", TRANSPARENT);
      await expect(held.dot).toBeVisible();
      await expect(held.dot).toHaveCSS(
        "border-top-color",
        await colorOf(page, "primary-foreground"),
      );
    });

    test("in a list, a choice hovered anywhere on its line takes the fill of accent in its circle, and the one that holds keeps its own", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/chosen"));
      const group = groupOf(page, "Ai được xem");
      const empty = choiceOf(group, "Mọi người");
      const held = choiceOf(group, "Người có đường dẫn");

      await page.getByText("Mọi người", { exact: true }).hover();

      await expect(empty.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );

      await held.item.hover();

      await expect(held.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );
    });

    test("as cards, a box is in card edged in input, the one that holds has an edge in primary and a tint of it, and one hovered the fill of accent around a circle in card", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/cards"));
      const group = groupOf(page, "Send to");
      const empty = choiceOf(group, "Laptop at home");
      const held = choiceOf(group, "Lan's phone");

      await expect(empty.item).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(empty.item).toHaveCSS("border-top-width", "1px");
      await expect(empty.item).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );

      await expect(held.item).toHaveCSS(
        "border-top-color",
        await colorOf(page, "primary"),
      );
      await expect(held.item).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );
      await expect(held.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "primary"),
      );

      await empty.item.hover();

      await expect(empty.item).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(empty.circle).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );

      await held.item.hover();

      await expect(held.item).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );
    });

    test("Tab shows the ring around the circle in a list, and around the box of a card, 2 px wide and 2 px away", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/chosen"));
      const inList = choiceOf(
        groupOf(page, "Ai được xem"),
        "Người có đường dẫn",
      );

      await expect(inList.circle).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(inList.radio).toBeFocused();
      await expect(inList.circle).toHaveCSS("outline-style", "solid");
      await expect(inList.circle).toHaveCSS("outline-width", "2px");
      await expect(inList.circle).toHaveCSS("outline-offset", "2px");
      await expect(inList.circle).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(inList.item).toHaveCSS("outline-style", "none");

      await open(page, addressOf(theme, scheme, "radio-group/cards"));
      const asCard = choiceOf(groupOf(page, "Send to"), "Lan's phone");

      await expect(asCard.item).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(asCard.radio).toBeFocused();
      await expect(asCard.item).toHaveCSS("outline-style", "solid");
      await expect(asCard.item).toHaveCSS("outline-width", "2px");
      await expect(asCard.item).toHaveCSS("outline-offset", "2px");
      await expect(asCard.item).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(asCard.circle).toHaveCSS("outline-style", "none");
    });

    test("invalid, each radio button is described by the error, each empty circle is edged in destructive, with the error in destructive under the choices, until a person chooses", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/invalid"));
      const group = groupOf(page, "Who can listen");
      const first = choiceOf(group, "Only me");
      const last = choiceOf(group, "Everyone");
      const error = page.getByText("Choose who can listen.");

      await expect(group).toHaveAttribute("aria-invalid", "true");
      await expect(group).toHaveAccessibleDescription("Choose who can listen.");
      await expect(last.radio).toHaveAccessibleDescription(
        "Choose who can listen.",
      );
      await expect(error).toHaveCSS(
        "color",
        await colorOf(page, "destructive"),
      );
      await expect(first.circle).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
      await expect(last.circle).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );

      await first.item.click();

      await expect(group).not.toHaveAttribute("aria-invalid");
      await expect(error).toHaveCount(0);
      await expect(last.circle).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
    });

    test("as cards, invalid, the circle of each box is edged in destructive, and the box keeps its edge in input", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "radio-group/cards-invalid"));
      const { circle, item } = choiceOf(
        groupOf(page, "Gửi tới thiết bị nào"),
        "Máy tính ở nhà",
      );

      await expect(circle).toHaveCSS(
        "border-top-color",
        await colorOf(page, "destructive"),
      );
      await expect(item).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
    });
  });
}

test.describe("what a screen reader meets", () => {
  test("a fieldset that is a radio group, named by its label and described by its description, and a radio button for each choice, named by its label alone and described by its own description, then by the group's", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "radio-group/with-description"),
    );
    const group = groupOf(page, "Who can listen");
    const { radio } = choiceOf(group, "People with the link");

    await expect(group).toHaveJSProperty("tagName", "FIELDSET");
    await expect(group).toHaveAccessibleDescription(
      "You can change this at any time.",
    );
    await expect(group.getByRole("radio")).toHaveCount(3);
    await expect(radio).toHaveJSProperty("type", "radio");
    await expect(radio).toHaveAccessibleDescription(
      "Anyone who has the link listens, with no account. You can change this at any time.",
    );
    await expect(
      group.getByRole("radio", { checked: true }),
    ).toHaveAccessibleName("Only me");
  });

  test("a group with nothing chosen, as the server drew it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/none"));

    await expect(
      groupOf(page, "Ai được nghe").getByRole("radio", { checked: true }),
    ).toHaveCount(0);
  });
});

test.describe("by a press", () => {
  test("a choice is chosen by a press on its words, and the one that held is not any more", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/none"));
    const group = groupOf(page, "Ai được nghe");
    const second = choiceOf(group, "Người có đường dẫn");
    const last = choiceOf(group, "Mọi người");

    await page.getByText("Ai có đường dẫn đều nghe được").click();

    await expect(second.radio).toBeChecked();
    await expect(second.dot).toBeVisible();

    await page.getByText("Mọi người", { exact: true }).click();

    await expect(last.radio).toBeChecked();
    await expect(second.radio).not.toBeChecked();
    await expect(second.dot).toBeHidden();
  });

  test("a card is chosen by a press anywhere on it, at its end too", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/cards"));
    const { item, radio } = choiceOf(
      groupOf(page, "Send to"),
      "Laptop at home",
    );
    const box = await boxOf(item);

    await page.mouse.click(box.left + box.width - 6, box.top + box.height - 6);

    await expect(radio).toBeChecked();
  });

  test("a choice that is disabled is half as opaque, and takes no press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/cards"));
    const group = groupOf(page, "Send to");
    const { item, radio } = choiceOf(group, "Tablet");

    await expect(radio).toBeDisabled();
    await expect(item).toHaveCSS("opacity", "0.5");
    await expect(item).toHaveCSS("pointer-events", "none");
    await expect(group).toBeEnabled();
    await expect(group).toHaveCSS("opacity", "1");
  });
});

test.describe("by the keys", () => {
  test("Tab stops at the choice that holds, the down and right arrows move to the next and choose it, from the last to the first, and Tab leaves the group", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/chosen"));
    const group = groupOf(page, "Ai được xem");
    const first = choiceOf(group, "Chỉ mình tôi");
    const second = choiceOf(group, "Người có đường dẫn");
    const last = choiceOf(group, "Mọi người");

    await pressTab(page);

    await expect(second.radio).toBeFocused();

    await page.keyboard.press("ArrowDown");

    await expect(last.radio).toBeFocused();
    await expect(last.radio).toBeChecked();

    await page.keyboard.press("ArrowRight");

    await expect(first.radio).toBeFocused();
    await expect(first.radio).toBeChecked();
    await expect(last.radio).not.toBeChecked();

    await pressTab(page);

    await expect(group.locator(":focus")).toHaveCount(0);
  });

  test("the up and left arrows move to the choice before and choose it, from the first to the last", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/chosen"));
    const group = groupOf(page, "Ai được xem");
    const first = choiceOf(group, "Chỉ mình tôi");
    const last = choiceOf(group, "Mọi người");

    await pressTab(page);
    await page.keyboard.press("ArrowUp");

    await expect(first.radio).toBeFocused();
    await expect(first.radio).toBeChecked();

    await page.keyboard.press("ArrowLeft");

    await expect(last.radio).toBeFocused();
    await expect(last.radio).toBeChecked();
  });

  test("with nothing chosen, Tab stops at the first choice and chooses nothing, and Space chooses it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/none"));
    const group = groupOf(page, "Ai được nghe");
    const first = choiceOf(group, "Chỉ mình tôi");

    await pressTab(page);

    await expect(first.radio).toBeFocused();
    await expect(group.getByRole("radio", { checked: true })).toHaveCount(0);

    await page.keyboard.press(" ");

    await expect(first.radio).toBeChecked();
  });

  test("the arrows pass over a choice that is disabled, both ways", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/disabled-choice"));
    const group = groupOf(page, "Ai được sửa");
    const first = choiceOf(group, "Chỉ mình tôi");
    const last = choiceOf(group, "Mọi người");

    await pressTab(page);
    await page.keyboard.press("ArrowDown");

    await expect(last.radio).toBeFocused();
    await expect(last.radio).toBeChecked();

    await page.keyboard.press("ArrowUp");

    await expect(first.radio).toBeChecked();
  });
});

test.describe("its measures, in a list", () => {
  test("the circle is 16 px, level with the first line of its label and 10 px before it, and the dot 6 px at its middle", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "radio-group/with-description"),
    );
    const { circle, dot } = choiceOf(
      groupOf(page, "Who can listen"),
      "Only me",
    );
    const label = page.getByText("Only me", { exact: true });

    const circleBox = await boxOf(circle);
    const dotBox = await boxOf(dot);
    const labelBox = await boxOf(label);

    expect([circleBox.width, circleBox.height]).toStrictEqual([16, 16]);
    expect([dotBox.width, dotBox.height]).toStrictEqual([6, 6]);
    expect(dotBox.left - circleBox.left).toBe(5);
    expect(dotBox.top - circleBox.top).toBe(5);
    expect(circleBox.top + circleBox.height / 2).toBe(
      labelBox.top + labelBox.height / 2,
    );
    expect(labelBox.left - (circleBox.left + circleBox.width)).toBe(10);

    const corner = await circle.evaluate((node: Element) =>
      Number(getComputedStyle(node).borderTopLeftRadius.replace("px", "")),
    );

    expect(corner).toBeGreaterThanOrEqual(8);
  });

  test("a choice of one line is 32 px tall, the next starts where it ends, and each is as wide as the group", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/none"));
    const group = groupOf(page, "Ai được nghe");
    const first = await boxOf(choiceOf(group, "Chỉ mình tôi").item);
    const second = await boxOf(choiceOf(group, "Người có đường dẫn").item);
    const whole = await boxOf(group);

    expect(first.height).toBe(32);
    expect(second.top).toBe(first.top + first.height);
    expect(first.width).toBe(whole.width);
  });

  test("the label of a choice is 14 px on a 20 px line at weight 500, and its description 2 px under it at 400 in muted-foreground", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "radio-group/with-description"),
    );
    const label = page.getByText("People with the link", { exact: true });
    const description = page.getByText("Anyone who has the link listens");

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

    const labelBox = await boxOf(label);
    const descriptionBox = await boxOf(description);

    expect(descriptionBox.top - (labelBox.top + labelBox.height)).toBe(2);
  });

  test("the label of the group is at weight 500, its description 2 px under it, the choices 6 px under the words, and the error 6 px under the choices", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/stacked-accents"));
    const group = groupOf(page, "ẤỄỖỰ ấễỗự");
    const label = page.getByText("ẤỄỖỰ ấễỗự", { exact: true }).first();

    await expect(label).toHaveCSS("font-weight", "500");
    await expect(label).toHaveCSS("line-height", "20px");

    const gaps = await group.evaluate((node: Element) => {
      const [text, list, error] = [...node.children].map((child: Element) =>
        child.getBoundingClientRect(),
      );
      const [name, help] = [...(node.firstElementChild?.children ?? [])].map(
        (child: Element) => child.getBoundingClientRect(),
      );
      return {
        errorUnderList: (error?.top ?? 0) - (list?.bottom ?? 0),
        helpUnderName: (help?.top ?? 0) - (name?.bottom ?? 0),
        listUnderText: (list?.top ?? 0) - (text?.bottom ?? 0),
      };
    });

    expect(gaps).toStrictEqual({
      errorUnderList: 6,
      helpUnderName: 2,
      listUnderText: 6,
    });
  });

  test("on a coarse pointer a choice of one line is 44 px tall @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/none"));
    const { item } = choiceOf(groupOf(page, "Ai được nghe"), "Chỉ mình tôi");

    await expect(item).toHaveCSS("height", "44px");
  });
});

test.describe("its measures, as cards", () => {
  test("a card of one line is 48 px tall, with a corner of 14 px, 12 px at each side and an edge of 1 px, as wide as the group, 8 px from the next", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/in-a-form"));
    const group = groupOf(page, "Thiết bị nhận tệp");
    const { item } = choiceOf(group, "Điện thoại của Lan");

    await expect(item).toHaveCSS("height", "48px");
    await expect(item).toHaveCSS("border-top-left-radius", "14px");
    await expect(item).toHaveCSS("padding-left", "12px");
    await expect(item).toHaveCSS("padding-right", "12px");
    await expect(item).toHaveCSS("padding-top", "13px");
    await expect(item).toHaveCSS("border-top-width", "1px");

    const first = await boxOf(item);
    const second = await boxOf(choiceOf(group, "Máy tính ở nhà").item);
    const whole = await boxOf(group);

    expect(first.width).toBe(whole.width);
    expect(second.top - (first.top + first.height)).toBe(8);
  });

  test("a card with a description is as tall as its two lines, with stacked accents in both", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/stacked-accents"));
    const { item } = choiceOf(
      groupOf(page, "Giọng đọc của NGUYỄN ĐỖ"),
      "NGUYỄN",
    );

    // 13 px, a line of 20 px, 2 px, a line of 20 px, 13 px, and the edges.
    await expect(item).toHaveCSS("height", "70px");
  });
});

test.describe("in a row", () => {
  test("a list stands on one line, 20 px between two choices, and cards share the row: as wide and as tall as each other, 8 px apart", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/horizontal"));
    const list = groupOf(page, "Whose voice is this");
    const mine = await boxOf(choiceOf(list, "Mine").item);
    const theirs = await boxOf(choiceOf(list, "Someone else's").item);

    expect(theirs.top).toBe(mine.top);
    expect(theirs.left - (mine.left + mine.width)).toBe(20);

    const cards = groupOf(page, "Who speaks in it");
    const me = await boxOf(choiceOf(cards, "Me").item);
    const other = await boxOf(choiceOf(cards, "Someone else").item);
    const whole = await boxOf(cards);

    expect(other.top).toBe(me.top);
    expect(other.width).toBe(me.width);
    expect(other.height).toBe(me.height);
    expect(other.left - (me.left + me.width)).toBe(8);
    expect(me.width * 2 + 8).toBe(whole.width);
  });

  test("cards that do not fit in the row stand one under another, each as wide as the group @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/horizontal"));
    const cards = groupOf(page, "Who speaks in it");
    const me = await boxOf(choiceOf(cards, "Me").item);
    const other = await boxOf(choiceOf(cards, "Someone else").item);
    const whole = await boxOf(cards);

    expect(other.top - (me.top + me.height)).toBe(8);
    expect(me.width).toBe(whole.width);
    expect(other.width).toBe(whole.width);
  });
});

test.describe("in a form", () => {
  test("the form holds the choice under the name the app gave, and the next choice after a press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/in-a-form"));
    const group = groupOf(page, "Thiết bị nhận tệp");
    const held = async (): Promise<unknown> => {
      const entries = await page.evaluate(() => [
        ...new FormData(document.querySelector("form") ?? undefined).entries(),
      ]);
      return entries;
    };

    expect(await held()).toStrictEqual([["thiet-bi", "may-tinh"]]);

    await choiceOf(group, "Điện thoại của Lan").item.click();

    expect(await held()).toStrictEqual([["thiet-bi", "dien-thoai"]]);
  });
});

test.describe("disabled as a whole", () => {
  test("its words and each choice are dimmed to half, once, and no choice takes the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/disabled"));
    const group = groupOf(page, "Ai được tải về");
    const { item, radio } = choiceOf(group, "Người có đường dẫn");

    await pressTab(page);

    // The fieldset has the attribute, which disables each radio button
    // it holds: a screen reader meets each as disabled.
    await expect(group).toHaveAttribute("disabled", "");
    await expect(radio).toBeDisabled();
    await expect(page.locator("input:focus")).toHaveCount(0);
    await expect(group).toHaveCSS("opacity", "1");
    await expect(item).toHaveCSS("opacity", "0.5");
    await expect(item).toHaveCSS("pointer-events", "none");
    await expect(page.getByText("Ai được tải về")).toHaveCSS("opacity", "0.5");
    await expect(page.getByText("Chỉ chủ của bản ghi đổi được.")).toHaveCSS(
      "opacity",
      "0.5",
    );
    await expect(page.getByText("Bản ghi này đã khóa.")).toHaveCSS(
      "opacity",
      "0.5",
    );
  });
});

test.describe("in forced colors", () => {
  test("the circle that holds is drawn by its edge and its dot, which no other circle has, and a card by its edge", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/chosen"));
    const group = groupOf(page, "Ai được xem");
    const held = choiceOf(group, "Người có đường dẫn");

    await expect(held.circle).toHaveCSS("border-top-color", TRANSPARENT);

    await forceColors(page);

    await expect(held.circle).toHaveCSS("border-top-width", "1px");
    await expect(held.circle).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(held.dot).toHaveCSS("border-top-width", "3px");
    await expect(held.dot).toBeVisible();
    await expect(choiceOf(group, "Mọi người").dot).toBeHidden();

    await open(page, addressOf("jade", "light", "radio-group/cards"));
    const card = choiceOf(groupOf(page, "Send to"), "Lan's phone");

    await expect(card.item).toHaveCSS("border-top-style", "solid");
    await expect(card.item).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});

test.describe("a fill that changes", () => {
  test("takes 150 ms, and no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/cards"));
    const { circle, item } = choiceOf(groupOf(page, "Send to"), "Lan's phone");

    await expect(circle).toHaveCSS("transition-duration", "0.15s, 0.15s");
    await expect(circle).toHaveCSS(
      "transition-property",
      "background-color, border-color",
    );
    await expect(item).toHaveCSS("transition-duration", "0.15s, 0.15s");

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(circle).toHaveCSS("transition-duration", NO_TIME);
    await expect(item).toHaveCSS("transition-duration", NO_TIME);
  });
});

test.describe("long words", () => {
  test("every word wraps, a link with no space breaks, the circle keeps its size, and nothing scrolls sideways", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/long-label"));
    const group = groupOf(
      page,
      "Những ai được nghe bản ghi âm của buổi họp hôm thứ Ba tuần trước",
    );
    const { circle, item } = choiceOf(
      group,
      "https://vidu.example.vn/mot-duong-dan-rat-dai-khong-co-khoang-trang-nao",
    );

    const widths = await group.evaluate((node: Element) => [
      node.scrollWidth,
      node.clientWidth,
    ]);
    const itemBox = await boxOf(item);
    const whole = await boxOf(group);

    expect(widths[0]).toBe(widths[1]);
    expect(itemBox.height).toBeGreaterThan(32 + 20);
    expect(itemBox.width).toBe(whole.width);
    await expect(circle).toHaveCSS("width", "16px");
    await expect(circle).toHaveCSS("height", "16px");
  });
});

test.describe("a label that is hidden", () => {
  test("still names the group, takes no room, and leaves no gap above the choices", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/label-hidden"));
    const group = groupOf(page, "Send to");
    const { item } = choiceOf(group, "Lan's phone");

    const label = await boxOf(group.getByText("Send to"));
    const whole = await boxOf(group);
    const first = await boxOf(item);

    expect([label.width, label.height]).toStrictEqual([1, 1]);
    expect(first.top).toBe(whole.top);
  });
});

test.describe("required", () => {
  test("it says so to a screen reader, holds the form back at its first choice while none is made, and lets it go once one is", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/required"));
    const group = groupOf(page, "Who can listen");
    const first = choiceOf(group, "Only me");
    const send = page.getByRole("button", { name: "Share the recording" });

    await expect(group).toHaveAttribute("aria-required", "true");
    await expect(group).not.toHaveAttribute("aria-invalid");
    await expect(first.radio).toHaveJSProperty("required", true);
    await expect(first.circle).toHaveCSS(
      "border-top-color",
      await colorOf(page, "input"),
    );

    await send.click();

    await expect(first.radio).toBeFocused();
    expect(new URL(page.url()).search).toBe("");

    await choiceOf(group, "Everyone").item.click();
    await send.click();

    await expect(page).toHaveURL(/\?audience=everyone#props$/u);
  });
});

test.describe("a word too long for its line", () => {
  test("breaks, in the label, the description and the error of the group: the group is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "radio-group/long-word"));
    const group = groupOf(
      page,
      "NhữngAiĐượcNgheBảnGhiÂmCủaBuổiHọpHômThứBaTuầnTrước",
    );
    const heights = await group.evaluate((node: Element) =>
      ["[id$='-label']", "[id$='-description']", "[id$='-error']"].map(
        (part: string) =>
          node.querySelector(part)?.getBoundingClientRect().height ?? 0,
      ),
    );

    expect(await overflowOf(group)).toBe(0);
    await expect(group).toHaveCSS("width", "288px");
    expect(Math.min(...heights)).toBeGreaterThan(20);
  });
});
