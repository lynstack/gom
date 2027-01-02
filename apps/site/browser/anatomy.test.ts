/**
 * The anatomy of a component on its page of the docs: the component
 * with a number beside each part, the list of its parts, and the code
 * that writes them.
 */
import type { Locator, Page } from "@playwright/test";
import { addressOf, open, test, violationsOf } from "./site.ts";
import { docOf } from "./pages.ts";
import { expect } from "@playwright/test";
import { pressTab } from "./engines.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The page of the component `name`, in jade and light. */
function pageOf(name: string): string {
  return `/jade/docs/components/${name}`;
}

/** The stage of the anatomy on the page. */
function stageOf(page: Page): Locator {
  return page.locator("[data-anatomy='stage']");
}

/** The row of the part `name` in the list of parts. */
function rowOf(page: Page, name: string): Locator {
  return page
    .getByRole("list", { name: "Parts" })
    .getByRole("button")
    .filter({ has: page.getByText(name, { exact: true }) });
}

/** The stage of the anatomy on the page, once its numbers are drawn: the page answers a person from then on. */
async function drawnStage(page: Page): Promise<Locator> {
  const stage = stageOf(page);
  await expect(stage.locator("[data-anatomy='pin']")).not.toHaveCount(0);
  return stage;
}

/** How many numbers and ends of a leader lie outside the stage. */
async function outOf(stage: Readonly<Locator>): Promise<number> {
  const out = await stage.evaluate((node: Element) => {
    const within = node.getBoundingClientRect();
    return [...node.querySelectorAll("[data-anatomy='pin'], circle")].filter(
      (mark: Element) => {
        const box = mark.getBoundingClientRect();
        return (
          box.left < within.left ||
          box.right > within.right ||
          box.top < within.top ||
          box.bottom > within.bottom
        );
      },
    ).length;
  });
  return out;
}

/** The classes of the first element under `root` that carries each part by name, by that name. */
async function classesByPart(
  root: Readonly<Locator>,
): Promise<ReadonlyMap<string, string>> {
  const found = await root
    .locator("[data-part]")
    .evaluateAll((elements: readonly Element[]) =>
      elements.map((element: Element): [string, string] => [
        element.attributes.getNamedItem("data-part")?.value ?? "",
        element.getAttribute("class") ?? "",
      ]),
    );
  return new Map(found.toReversed());
}

/** Each component with parts: how many it has, and how many the eye sees. */
const COMPONENTS: readonly (readonly [string, number, number])[] = [
  ["copy-button", 2, 2],
  ["tabs", 5, 5],
  ["text-field", 11, 11],
  ["number-field", 13, 13],
  ["password-field", 9, 9],
  ["search-field", 4, 4],
  ["textarea", 6, 6],
  ["switch", 7, 6],
  ["dialog", 11, 11],
  ["sheet", 13, 13],
  ["menu", 8, 8],
  ["tooltip", 4, 4],
  ["popover", 8, 8],
  ["banner", 9, 9],
  ["toast", 11, 11],
  ["checkbox", 8, 7],
  ["radio-group", 13, 12],
  ["segmented-control", 7, 6],
  ["select", 15, 15],
  ["combobox", 30, 28],
  ["command-palette", 20, 19],
  ["avatar", 4, 4],
  ["avatar-group", 4, 3],
  ["status-screen", 6, 6],
  ["progress-bar", 3, 2],
  ["qr-code", 3, 3],
  ["slider", 11, 10],
  ["accordion", 10, 10],
  ["file-upload", 24, 23],
  ["breadcrumb", 6, 6],
  ["pagination", 9, 9],
  ["sidebar", 23, 23],
  ["table", 9, 9],
  ["data-table", 42, 30],
];

/** How many parts a phone leaves no room for: of a table, the column that takes the width left over. */
const NO_ROOM: ReadonlyMap<string, number> = new Map([["data-table", 1]]);

for (const [name, parts, seen] of COMPONENTS) {
  test(`${name}: each part that is seen has a number inside the stage, and a leader that ends on the stage`, async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf(name));
    const stage = stageOf(page);

    await expect(
      page.getByRole("list", { name: "Parts" }).getByRole("listitem"),
    ).toHaveCount(parts);
    await expect(stage.locator("[data-anatomy='pin']")).toHaveCount(seen);

    expect(await outOf(stage)).toBe(0);
  });

  test(`${name}: on a phone each part that is seen has a number too, inside the stage @coarse`, async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf(name));
    const stage = stageOf(page);

    await expect(stage.locator("[data-anatomy='pin']")).toHaveCount(
      seen - (NO_ROOM.get(name) ?? 0),
    );

    expect(await outOf(stage)).toBe(0);
  });
}

test.describe("a part of the list", () => {
  test("pointed at, is lit in the list, on the stage and in the code that writes it, and no longer when the pointer leaves", async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf("tabs"));
    const row = rowOf(page, "trigger");
    const stage = await drawnStage(page);
    const light = stage.locator("[data-anatomy='light']");

    await expect(light).toHaveCount(0);

    await row.hover();

    await expect(row).toHaveAttribute("data-lit", "");
    await expect(
      stageOf(page).locator("[data-anatomy='pin'][data-lit]"),
    ).toHaveText("3");
    await expect(
      page.locator("pre [data-lit]").filter({ hasText: "<Tab " }),
    ).toHaveCount(1);

    const over = await light.evaluate((node: Element) => {
      const tab = node
        .closest("[data-anatomy='stage']")
        ?.querySelector("[data-part='trigger']")
        ?.getBoundingClientRect();
      const box = node.getBoundingClientRect();
      return [
        Math.round(box.left - (tab?.left ?? 0)),
        Math.round(box.top - (tab?.top ?? 0)),
        Math.round(box.width - (tab?.width ?? 0)),
      ];
    });

    expect(over).toStrictEqual([-2, -2, 4]);

    await page.mouse.move(0, 0);

    await expect(light).toHaveCount(0);
  });

  test("is lit by the keyboard, and a press holds it lit after the focus has left", async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf("text-field"));
    await drawnStage(page);
    const row = rowOf(page, "errorText");

    await row.focus();

    await expect(row).toHaveAttribute("data-lit", "");
    await expect(row).toHaveAttribute("aria-pressed", "false");

    await page.keyboard.press("Enter");
    await pressTab(page);

    await expect(row).not.toBeFocused();

    await expect(row).toHaveAttribute("aria-pressed", "true");
    await expect(row).toHaveAttribute("data-lit", "");
    await expect(
      page.locator("pre [data-lit]").filter({ hasText: "error=" }),
    ).toHaveCount(1);

    await row.click();

    await expect(row).toHaveAttribute("aria-pressed", "false");
  });

  test("the whole is lit by its edge, which is drawn in dashes until then", async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf("switch"));
    const stage = await drawnStage(page);
    const edge = stage.locator("span.border-dashed");

    await expect(edge).toHaveCount(1);

    await rowOf(page, "root").hover();

    await expect(edge).toHaveCount(0);
    await expect(stage.locator("[data-anatomy='light']")).toHaveCount(1);
  });
});

test.describe("the leader of a part", () => {
  test("ends on the edge of its part", async ({ page }: Fixtures) => {
    await open(page, pageOf("tabs"));
    const stage = await drawnStage(page);

    const off = await stage.evaluate((node: Element) => {
      const within = node.getBoundingClientRect();
      const parts = ["list", "trigger", "indicator", "content"];
      return parts.filter((part: string, at: number) => {
        const box = node
          .querySelector(`[data-part='${part}']`)
          ?.getBoundingClientRect();
        const dot = node.querySelectorAll("svg circle")[at + 1];
        const across = Number(dot?.getAttribute("cx")) + within.left;
        const down = Number(dot?.getAttribute("cy")) + within.top;
        const inside =
          box !== undefined &&
          across > box.left - 1 &&
          across < box.right + 1 &&
          down > box.top - 1 &&
          down < box.bottom + 1;
        const onAnEdge = [
          (box?.left ?? 0) - across,
          (box?.right ?? 0) - across,
          (box?.top ?? 0) - down,
          (box?.bottom ?? 0) - down,
        ].some((far: number) => Math.abs(far) < 1);
        return !(inside && onAnEdge);
      });
    });

    expect(off).toStrictEqual([]);
  });
});

test.describe("a part that the stage does not draw", () => {
  test("says so in the list, and one that it numbers does not", async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf("switch"));
    await drawnStage(page);

    await expect(rowOf(page, "hiddenInput")).toContainText(
      "Not numbered in the picture.",
    );
    await expect(rowOf(page, "thumb")).not.toContainText(
      "Not numbered in the picture.",
    );
  });
});

test.describe("a number on the stage", () => {
  test("pressed, holds its part lit and says what it is under the stage, until it is pressed again @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, pageOf("sidebar"));
    const stage = await drawnStage(page);
    const caption = page.locator("[data-anatomy='caption']");
    const before = await caption.boundingBox();
    const pin = stage
      .locator("[data-anatomy='pin']")
      .filter({ hasText: /^8$/u });

    await expect(caption).toContainText("23 parts");

    await pin.click();
    await page.mouse.move(0, 0);

    await expect(stage.locator("[data-anatomy='light']")).toHaveCount(1);
    await expect(caption).toContainText("itemGroup");
    await expect(rowOf(page, "itemGroup")).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    const after = await caption.boundingBox();

    expect(after?.height).toBe(before?.height);

    await pin.click();
    await page.mouse.move(0, 0);

    await expect(stage.locator("[data-anatomy='light']")).toHaveCount(0);
    await expect(caption).toContainText("23 parts");
  });
});

test.describe("the component on the stage", () => {
  for (const name of ["tabs", "switch", "data-table", "sidebar"]) {
    test(`is a picture: nothing in ${name} takes the focus`, async ({
      page,
    }: Fixtures) => {
      await open(page, pageOf(name));
      const stage = await drawnStage(page);

      // What stands before the first part of the list would be the last control of the stage.
      await page
        .getByRole("list", { name: "Parts" })
        .getByRole("button")
        .first()
        .focus();
      await page.keyboard.press("Shift+Tab");

      await expect(stage.locator(":focus")).toHaveCount(0);
    });
  }

  test("does not change when it is pressed", async ({ page }: Fixtures) => {
    await open(page, pageOf("switch"));
    const stage = await drawnStage(page);
    const input = stage.locator("[data-part='hidden-input']");

    await stage.getByText("Remember this device").click({ force: true });

    await expect(input).not.toBeChecked();
  });
});

/** Each component that floats: the case that draws a real one, and how a test opens it. */
const FLOATING: readonly (readonly [
  string,
  string,
  (page: Page) => Promise<void>,
])[] = [
  [
    "dialog",
    "dialog/with-field",
    async (page: Page): Promise<void> => {
      await page.getByRole("button", { name: "Rename the voice" }).click();
    },
  ],
  [
    "sheet",
    "sheet/list",
    async (page: Page): Promise<void> => {
      await page.getByRole("button").first().click();
    },
  ],
  [
    "menu",
    "menu/choices",
    async (page: Page): Promise<void> => {
      await page.getByRole("button", { name: "English" }).click();
    },
  ],
  [
    "select",
    "select/groups",
    async (page: Page): Promise<void> => {
      await page.getByRole("combobox", { name: "Voice" }).click();
    },
  ],
  [
    "combobox",
    "combobox/several",
    async (page: Page): Promise<void> => {
      await page.getByRole("combobox", { name: "Invite people" }).click();
    },
  ],
  [
    "command-palette",
    "command-palette/commands",
    async (page: Page): Promise<void> => {
      await page.getByRole("button", { name: "Run a command" }).click();
      await page.getByRole("combobox").fill("project");
    },
  ],
  [
    "popover",
    "popover/with-field",
    async (page: Page): Promise<void> => {
      await page.getByRole("button", { name: "Share" }).click();
    },
  ],
  [
    "toast",
    "toast/with-action",
    async (page: Page): Promise<void> => {
      await page.getByRole("button", { name: "Delete the voice" }).click();
    },
  ],
  [
    "tooltip",
    "tooltip/description",
    async (page: Page): Promise<void> => {
      await pressTab(page);
    },
  ],
];

for (const [name, example, opened] of FLOATING) {
  test(`${name}: standing still on its stage, each part wears the classes that the part of a real one wears`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", example));
    await opened(page);
    // The box of what floats is its content, and of a toast its root.
    await expect(
      page.locator("[data-part='content'], fieldset[data-part='root']"),
    ).toBeVisible();
    const real = await classesByPart(page.locator("body"));

    await open(page, pageOf(name));
    const still = await classesByPart(await drawnStage(page));
    const both = [...still.keys()].filter((part: string) => real.has(part));

    expect(both.length).toBeGreaterThan(3);
    // A part on the stage may add classes of its own, after the recipe's, to stand where Ark UI would put it.
    expect(
      both.filter(
        (part: string) =>
          !`${still.get(part) ?? ""} `.startsWith(`${real.get(part) ?? ""} `),
      ),
    ).toStrictEqual([]);
  });
}

test.describe("a page with an anatomy", () => {
  for (const name of ["tabs", "dialog"]) {
    test(`of ${name} fails no rule of axe`, async ({ page }: Fixtures) => {
      await open(page, pageOf(name));
      await expect(
        stageOf(page).locator("[data-anatomy='pin']"),
      ).not.toHaveCount(0);

      expect(await violationsOf(page)).toStrictEqual([]);
    });

    test(`of ${name} fits 320 px with no horizontal scroll, its numbers inside the stage @coarse`, async ({
      page,
    }: Fixtures) => {
      await open(page, pageOf(name));
      const stage = stageOf(page);
      await expect(stage.locator("[data-anatomy='pin']")).not.toHaveCount(0);

      const wide = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      const out = await stage.evaluate((node: Element) => {
        const within = node.getBoundingClientRect();
        return [...node.querySelectorAll("[data-anatomy='pin']")].filter(
          (pin: Element) =>
            pin.getBoundingClientRect().left < within.left ||
            pin.getBoundingClientRect().right > within.right,
        ).length;
      });

      expect([wide, out]).toStrictEqual([0, 0]);
    });
  }
});

test("says what a part is in words alone, with no link written as Markdown", async ({
  page,
}: Fixtures) => {
  await open(page, docOf("jade", "components/data-table"));
  const parts = page.getByRole("list", { name: "Parts" });

  await expect(parts).toContainText("a SearchField, with parts of its own");
  await expect(parts).not.toContainText("](");
});
