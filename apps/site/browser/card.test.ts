/**
 * The contract of Card, on the cases the site draws: what a person and a
 * screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import { PAGES, addressOf, colorOf, open, test } from "./site.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** A box on the page, in px, as the tests compare two. */
interface Box {
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}

/** Where `part` stands on the page. */
async function boxOf(part: Readonly<Locator>): Promise<Box> {
  const box = await part.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return { bottom, height, left, right, top, width };
  });
  return box;
}

/** The card that holds its words alone. */
function cardOf(page: Page, words: string): Locator {
  return page.getByText(words, { exact: true });
}

/** The text field named `name`, and the card that is its edge. */
function fieldOf(
  page: Page,
  name: string,
): { readonly card: Locator; readonly field: Locator } {
  const field = page.getByRole("textbox", { name });
  return { card: field.locator(".."), field };
}

/** Each padding: its case's words, and the room it leaves, in px. */
const PADDINGS = [
  ["md", "Chừa 16 px quanh nội dung.", "16px"],
  ["sm", "Chừa 12 px quanh nội dung.", "12px"],
  ["none", "Nội dung chạm tới mép thẻ.", "0px"],
] as const;

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("a plain card is filled with card, with its words in card-foreground and an edge 1 px wide in border", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "card/md"));
      const card = cardOf(page, "Chừa 16 px quanh nội dung.");

      await expect(card).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(card).toHaveCSS(
        "color",
        await colorOf(page, "card-foreground"),
      );
      await expect(card).toHaveCSS("border-top-style", "solid");
      await expect(card).toHaveCSS("border-top-width", "1px");
      await expect(card).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
    });

    test("a card that is a field has an edge in input, and draws the ring on it while its text field has the focus", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "card/field"));
      const { card, field } = fieldOf(page, "Ghi chú mới");

      await expect(card).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(card).toHaveCSS("border-top-width", "1px");
      await expect(card).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(card).toHaveCSS("outline-style", "none");

      await field.focus();

      await expect(card).toHaveCSS("outline-style", "solid");
      await expect(card).toHaveCSS("outline-width", "2px");
      await expect(card).toHaveCSS("outline-offset", "-1px");
      await expect(card).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });
  });
}

test.describe("its size", () => {
  for (const [padding, words, room] of PADDINGS) {
    test(`with padding ${padding} it leaves ${room} of room, in a corner of 16 px, with no shadow`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", `card/${padding}`));
      const card = cardOf(page, words);

      await expect(card).toHaveCSS("padding", room);
      await expect(card).toHaveCSS("border-radius", "16px");
      await expect(card).toHaveCSS("box-shadow", "none");
    });
  }

  test("it is as wide as its place, and as tall as what it holds", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/md"));
    const card = await boxOf(cardOf(page, "Chừa 16 px quanh nội dung."));

    expect(card.width).toBe(384);
    // A line of 20 px, 16 px of room above and below, and the edge.
    expect(card.height).toBe(20 + 32 + 2);
  });
});

test.describe("what it is not", () => {
  test("a control: it has no role and takes no focus, and Tab goes to the control it holds", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/with-a-control"));
    const button = page.getByRole("button", { name: "Chia sẻ" });
    const card = button.locator("..");

    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(card).not.toHaveAttribute("role");
    await expect(card).not.toHaveAttribute("tabindex");
  });

  test("a color alone: in forced colors its edge is drawn", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page, addressOf("jade", "light", "card/md"));
    const card = cardOf(page, "Chừa 16 px quanh nội dung.");

    await expect(card).toHaveCSS("border-top-width", "1px");
    await expect(card).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });
});

test.describe("what it does not cut", () => {
  test("the ring of a control 12 px from its edge is whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/with-a-control"));
    const button = page.getByRole("button", { name: "Chia sẻ" });
    const card = button.locator("..");

    await pressTab(page);
    const inner = await boxOf(button);
    const outer = await boxOf(card);

    await expect(button).toHaveCSS("outline-width", "2px");
    await expect(button).toHaveCSS("outline-offset", "2px");
    await expect(card).toHaveCSS("overflow", "visible");
    // The ring stands 4 px out of the button, inside the edge of the card.
    expect(inner.left - outer.left).toBe(13);
    expect(inner.top - outer.top).toBe(13);
  });

  test("a mark of a stacked accent on its first line, with no padding", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/stacked-accents"));
    const words = page.getByText("ẤỄỖỰ ấễỗự: Ầm ĩ ở Ổ Ỷ", { exact: true });
    const card = words.locator("..");
    const box = await boxOf(card);

    await expect(card).toHaveCSS("overflow", "visible");
    await expect(words).toHaveCSS("overflow", "visible");
    // A line of 24 px and the edge: the card takes no height of its own.
    expect(box.height).toBe(24 + 2);
  });

  test("a word longer than its line: it breaks, and a card in a grid 320 px wide is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/long-word"));
    const card = cardOf(page, "Nghiêngngảnghiêngngảnghiêngngảnghiêng");
    const grid = card.locator("..");
    const box = await boxOf(card);
    const place = await boxOf(grid);

    expect(place.width).toBe(320);
    // Two cards, 8 px apart.
    expect(box.width).toBe(156);
    // More than the one line of 20 px that the word would take unbroken.
    expect(box.height).toBeGreaterThan(20 + 24 + 2);
    expect(
      await card.evaluate(
        (node: Element) => node.scrollWidth <= node.clientWidth,
      ),
    ).toBe(true);
    expect(
      await grid.evaluate(
        (node: Element) => node.scrollWidth <= node.clientWidth,
      ),
    ).toBe(true);
  });
});

test.describe("a card that is a field", () => {
  test("shows the ring for the pointer too, since a person can type", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/field"));
    const { card, field } = fieldOf(page, "Ghi chú mới");

    await field.click();

    await expect(field).toBeFocused();
    await expect(card).toHaveCSS("outline-style", "solid");
    await expect(card).toHaveCSS("outline-width", "2px");
    // The text field has no outline of its own: the card shows its focus.
    await expect(field).toHaveCSS("outline-style", "none");
  });

  test("stays at rest while a button in it has the focus, which shows its own ring", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/field"));
    const { card, field } = fieldOf(page, "Ghi chú mới");
    const button = page.getByRole("button", { name: "Đính kèm tệp" });

    await field.focus();
    await pressTab(page);

    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("outline-style", "solid");
    await expect(button).toHaveCSS("outline-width", "2px");
    await expect(card).toHaveCSS("outline-style", "none");
  });

  test("shows the ring around the bar too, with no padding, in its corner of 16 px", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/field-with-a-bar"));
    const { card, field } = fieldOf(page, "Nội dung ghi chú");

    await expect(card).toHaveCSS("outline-style", "none");

    await field.click();

    await expect(field).toBeFocused();
    await expect(card).toHaveCSS("outline-style", "solid");
    await expect(card).toHaveCSS("outline-width", "2px");
    await expect(card).toHaveCSS("outline-offset", "-1px");
    await expect(card).toHaveCSS("border-radius", "16px");
    await expect(card).toHaveCSS("padding", "0px");
  });

  test("shows the ring for what has contenteditable, as an editor makes it in the page", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/field"));
    await fieldOf(page, "Ghi chú mới").field.evaluate((node: Element) => {
      const editor = document.createElement("div");
      editor.contentEditable = "true";
      editor.setAttribute("role", "textbox");
      editor.setAttribute("aria-label", "Trình soạn thảo");
      editor.textContent = "Ấn định ngày ra mắt";
      node.replaceWith(editor);
    });
    const { card, field: editor } = fieldOf(page, "Trình soạn thảo");

    await expect(card).toHaveCSS("outline-style", "none");

    await editor.click();

    await expect(editor).toBeFocused();
    await expect(card).toHaveCSS("outline-style", "solid");
    await expect(card).toHaveCSS("outline-width", "2px");
    await expect(card).toHaveCSS("outline-color", await colorOf(page, "ring"));
  });

  test("leaves a plain card at rest, whatever in it has the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "card/with-a-control"));
    const button = page.getByRole("button", { name: "Chia sẻ" });
    const card = button.locator("..");
    await card.evaluate((node: Element) => {
      const field = document.createElement("textarea");
      field.setAttribute("aria-label", "Ghi chú");
      node.append(field);
    });
    const field = page.getByRole("textbox", { name: "Ghi chú" });

    await field.focus();

    await expect(field).toBeFocused();
    await expect(card).toHaveCSS("outline-style", "none");
  });
});
