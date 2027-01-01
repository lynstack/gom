/**
 * The contract of SegmentedControl, on the cases the site draws: what a
 * person and a screen reader meet, whatever binding drew it.
 */
import type { Locator, Page } from "@playwright/test";
import {
  NO_TIME,
  TYPEFACE,
  forceColors,
  hidesBarElement,
  pressTab,
  toPartOfPixel,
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

/** What a test reads of a segmented control: the group a screen reader meets, and the track a person sees. */
interface Control {
  readonly group: Locator;
  /** The box that holds the segments. */
  readonly track: Locator;
}

/** What a test reads of one segment: the radio button a screen reader meets, and the label that holds it. */
interface Segment {
  readonly item: Locator;
  readonly radio: Locator;
}

/** The segmented control named `name`: its track is the last thing it holds. */
function controlOf(page: Page, name: string): Control {
  const group = page.getByRole("radiogroup", { exact: true, name });
  return { group, track: group.locator("> div").last() };
}

/** The segment named `name` of the group `group`: its item is the label that holds its radio button. */
function segmentOf(group: Readonly<Locator>, name: string): Segment {
  const radio = group.getByRole("radio", { exact: true, name });
  return { item: radio.locator("xpath=.."), radio };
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
  return {
    height: toPartOfPixel(box.height),
    left: toPartOfPixel(box.left),
    top: toPartOfPixel(box.top),
    width: toPartOfPixel(box.width),
  };
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("muted, the track is in muted with no edge that is seen, and the segment that holds is in card, raised by an edge in border and a shadow, with its word in foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "segmented-control/muted"));
      const control = controlOf(page, "Layout");
      const held = segmentOf(control.group, "List");
      const other = segmentOf(control.group, "Grid");

      await expect(control.track).toHaveCSS(
        "background-color",
        await colorOf(page, "muted"),
      );
      await expect(control.track).toHaveCSS("border-top-color", TRANSPARENT);
      await expect(control.track).toHaveCSS("height", "40px");
      await expect(held.item).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(held.item).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
      await expect(held.item).toHaveCSS("outline-style", "solid");
      await expect(held.item).toHaveCSS("outline-width", "1px");
      await expect(held.item).toHaveCSS(
        "outline-color",
        await colorOf(page, "border"),
      );
      await expect(held.item).not.toHaveCSS("box-shadow", "none");
      await expect(other.item).toHaveCSS("box-shadow", "none");
      await expect(other.item).toHaveCSS("background-color", TRANSPARENT);
    });

    test("the track is in card edged in input, the segment that holds has a tint of primary and its word in primary, and any other no fill and its word in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "segmented-control/theme"));
      const control = controlOf(page, "Theme");
      const held = segmentOf(control.group, "Light");
      const other = segmentOf(control.group, "Dark");

      await expect(control.track).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(control.track).toHaveCSS("border-top-width", "1px");
      await expect(control.track).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(held.radio).toBeChecked();
      await expect(held.item).toHaveCSS(
        "background-color",
        await tintOf(page, "primary", 10),
      );
      await expect(held.item).toHaveCSS(
        "color",
        await colorOf(page, "primary"),
      );
      await expect(other.item).toHaveCSS("background-color", TRANSPARENT);
      await expect(other.item).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("a segment under a pointer has its word in foreground and still no fill, and the one that holds keeps its own", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "segmented-control/theme"));
      const control = controlOf(page, "Theme");
      const held = segmentOf(control.group, "Light");
      const other = segmentOf(control.group, "Dark");

      await other.item.hover();

      await expect(other.item).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
      await expect(other.item).toHaveCSS("background-color", TRANSPARENT);

      await held.item.hover();

      await expect(held.item).toHaveCSS(
        "color",
        await colorOf(page, "primary"),
      );
    });

    test("Tab moves to the segment that holds, and shows the ring around the whole track, 2 px wide and 2 px away", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "segmented-control/theme"));
      const control = controlOf(page, "Theme");
      const held = segmentOf(control.group, "Light");

      await expect(control.track).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(held.radio).toBeFocused();
      await expect(control.track).toHaveCSS("outline-style", "solid");
      await expect(control.track).toHaveCSS("outline-width", "2px");
      await expect(control.track).toHaveCSS("outline-offset", "2px");
      await expect(control.track).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(held.item).toHaveCSS("outline-color", TRANSPARENT);
    });
  });
}

test.describe("what a screen reader meets", () => {
  test("a fieldset that is a radio group, named by its label, and a radio button for each segment, named by its word alone, of which one holds", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/with-icons"),
    );
    const { group } = controlOf(page, "Theme");

    await expect(group).toHaveJSProperty("tagName", "FIELDSET");
    await expect(group).not.toHaveAttribute("aria-describedby");
    await expect(group.getByRole("radio")).toHaveCount(3);
    await expect(group.getByRole("radio").first()).toHaveAccessibleName(
      "Light",
    );
    await expect(
      group.getByRole("radio", { checked: true }),
    ).toHaveAccessibleName("Dark");
  });
});

test.describe("by a press", () => {
  test("a segment is chosen, and the tint is on it at once: the one that held has none", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/two"));
    const control = controlOf(page, "Chế độ xem");
    const first = segmentOf(control.group, "Xem");
    const second = segmentOf(control.group, "Mã nguồn");

    await page.getByText("Mã nguồn").click();

    await expect(second.radio).toBeChecked();
    await expect(first.radio).not.toBeChecked();
    await expect(second.item).toHaveCSS(
      "background-color",
      await tintOf(page, "primary", 10),
    );
    await expect(first.item).toHaveCSS("background-color", TRANSPARENT);
  });

  test("a segment that is disabled is half as opaque, and takes no press", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/disabled-segment"),
    );
    const control = controlOf(page, "Giao diện của trang");
    const { item, radio } = segmentOf(control.group, "Tối");

    await expect(radio).toBeDisabled();
    await expect(item).toHaveCSS("opacity", "0.5");
    await expect(item).toHaveCSS("pointer-events", "none");
    await expect(control.group).toBeEnabled();
  });
});

test.describe("by the keys", () => {
  test("the right and down arrows move to the next segment and choose it, from the last to the first, and Tab leaves the control", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");

    await pressTab(page);
    await page.keyboard.press("ArrowRight");

    await expect(segmentOf(control.group, "Dark").radio).toBeFocused();
    await expect(segmentOf(control.group, "Dark").radio).toBeChecked();

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");

    await expect(segmentOf(control.group, "Light").radio).toBeFocused();
    await expect(segmentOf(control.group, "Light").radio).toBeChecked();

    await pressTab(page);

    await expect(control.group.locator(":focus")).toHaveCount(0);
  });

  test("the left and up arrows move to the segment before and choose it, from the first to the last", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");

    await pressTab(page);
    await page.keyboard.press("ArrowLeft");

    await expect(segmentOf(control.group, "System").radio).toBeFocused();
    await expect(segmentOf(control.group, "System").radio).toBeChecked();

    await page.keyboard.press("ArrowUp");

    await expect(segmentOf(control.group, "Dark").radio).toBeChecked();
  });

  test("the arrows pass over a segment that is disabled, both ways", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/disabled-segment"),
    );
    const control = controlOf(page, "Giao diện của trang");

    await pressTab(page);
    await page.keyboard.press("ArrowRight");

    await expect(segmentOf(control.group, "Theo máy").radio).toBeChecked();

    await page.keyboard.press("ArrowLeft");

    await expect(segmentOf(control.group, "Sáng").radio).toBeChecked();
  });
});

test.describe("its measures", () => {
  test("at md the track is 40 px tall with a corner of 12 px, and a segment 32 px with a corner of 8 px and 12 px at each side, 2 px from the next", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");
    const first = segmentOf(control.group, "Light").item;

    await expect(control.track).toHaveCSS("height", "40px");
    await expect(control.track).toHaveCSS("border-top-left-radius", "12px");
    await expect(control.track).toHaveCSS("padding-top", "3px");
    await expect(first).toHaveCSS("height", "32px");
    await expect(first).toHaveCSS("border-top-left-radius", "8px");
    await expect(first).toHaveCSS("padding-left", "12px");
    await expect(first).toHaveCSS("padding-right", "12px");

    const one = await boxOf(first);
    const next = await boxOf(segmentOf(control.group, "Dark").item);

    expect(next.left - (one.left + one.width)).toBe(2);
    expect(next.top).toBe(one.top);
  });

  test("at sm the track is 32 px tall with a corner of 10 px, and a segment 28 px with a corner of 8 px, 10 px at each side and its word at 12 px on an 18 px line", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/small"));
    const control = controlOf(page, "Giao diện");
    const first = segmentOf(control.group, "Sáng").item;

    await expect(control.track).toHaveCSS("height", "32px");
    await expect(control.track).toHaveCSS("border-top-left-radius", "10px");
    await expect(control.track).toHaveCSS("padding-top", "1px");
    await expect(first).toHaveCSS("height", "28px");
    await expect(first).toHaveCSS("border-top-left-radius", "8px");
    await expect(first).toHaveCSS("padding-left", "10px");
    await expect(first).toHaveCSS("font-size", "12px");
    await expect(first).toHaveCSS("line-height", "18px");
  });

  for (const name of ["Giao diện", "Giao diện, nền xám"] as const) {
    test(`compact, ${name}: the track is 36 px tall with a corner of 10 px, its segments 30 px and its text that of md`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "segmented-control/compact"));
      const { group, track } = controlOf(page, name);
      const segment = group.locator("[data-part='item']").first();

      await expect(track).toHaveCSS("height", "36px");
      await expect(track).toHaveCSS("border-top-left-radius", "10px");
      await expect(segment).toHaveCSS("height", "30px");
      await expect(segment).toHaveCSS("border-top-left-radius", "8px");
      await expect(segment).toHaveCSS("font-size", "14px");
    });
  }

  test("on a coarse pointer a segment of compact is 44 px tall too, in a track of 50 px @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/compact"));
    const { group, track } = controlOf(page, "Giao diện");

    await expect(group.locator("[data-part='item']").first()).toHaveCSS(
      "height",
      "44px",
    );
    await expect(track).toHaveCSS("height", "50px");
  });

  test("a word is 14 px on a 20 px line at weight 500, at the middle of its segment, and the label 6 px above the track at weight 500", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");
    const { item } = segmentOf(control.group, "System");
    const label = control.group.getByText("Theme");

    await expect(item).toHaveCSS("font-size", "14px");
    await expect(item).toHaveCSS("line-height", "20px");
    await expect(item).toHaveCSS("font-weight", "500");
    await expect(item).toHaveCSS("font-family", TYPEFACE);
    await expect(item).toHaveCSS("text-align", "center");
    await expect(label).toHaveCSS("font-weight", "500");

    const labelBox = await boxOf(label);
    const trackBox = await boxOf(control.track);

    expect(trackBox.top - (labelBox.top + labelBox.height)).toBe(6);
  });

  test("an icon is 8 px before its word at md", async ({ page }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/with-icons"),
    );
    const { item } = segmentOf(controlOf(page, "Theme").group, "Light");

    await expect(item).toHaveCSS("column-gap", "8px");

    const icon = await boxOf(item.locator("svg"));
    const word = await boxOf(item.getByText("Light"));

    expect(word.left - (icon.left + icon.width)).toBe(8);
  });

  test("it is as wide as its words need, and no wider than its place: each segment as wide as its own word and its padding", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");
    const whole = await boxOf(control.group);
    const place = await boxOf(control.group.locator("xpath=.."));
    const track = await boxOf(control.track);
    const { item } = segmentOf(control.group, "System");
    const segment = await boxOf(item);
    const word = await boxOf(item.getByText("System"));

    expect(whole.width).toBeLessThan(place.width);
    expect(track.width).toBe(whole.width);
    expect(segment.width).toBe(word.width + 24);
  });

  test("asked to fill its place, it is as wide as what holds it, and each segment grows by as much", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/full-width"),
    );
    const control = controlOf(page, "Encryption");
    const whole = await boxOf(control.group);
    const place = await boxOf(control.group.locator("xpath=.."));
    const grown = await Promise.all(
      ["Off", "Passphrase", "Secret link"].map(async (name: string) => {
        const { item } = segmentOf(control.group, name);
        const segment = await boxOf(item);
        const word = await boxOf(item.getByText(name));
        return segment.width - word.width;
      }),
    );

    expect(whole.width).toBe(place.width);
    expect(grown[0]).toBeGreaterThan(24);
    // To within what a browser rounds a box to.
    expect(Math.max(...grown) - Math.min(...grown)).toBeLessThan(0.1);
  });

  test("on a coarse pointer a segment is 44 px tall in a track of 52 px, and 44 px wide at least @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/two"));
    const control = controlOf(page, "Chế độ xem");
    const { item } = segmentOf(control.group, "Xem");

    await expect(item).toHaveCSS("height", "44px");
    await expect(control.track).toHaveCSS("height", "52px");

    const segment = await boxOf(item);

    expect(segment.width).toBeGreaterThanOrEqual(44);
  });

  test("on a coarse pointer a segment of sm is 44 px tall too, in a track of 48 px @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/small"));
    const control = controlOf(page, "Giao diện");
    const { item } = segmentOf(control.group, "Tối");

    await expect(item).toHaveCSS("height", "44px");
    await expect(control.track).toHaveCSS("height", "48px");

    const segment = await boxOf(item);

    expect(segment.width).toBeGreaterThanOrEqual(44);
  });

  test("stacked accents are whole, in capitals too: a segment is as tall as any other", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/stacked-accents"),
    );
    const control = controlOf(page, "ẤỄỖỰ ấễỗự");
    const { item } = segmentOf(control.group, "DỄ ĐỌC");

    await expect(item).toHaveCSS("height", "32px");
    await expect(item).toHaveCSS("overflow", "visible");
    await expect(control.track).toHaveCSS("height", "40px");
  });
});

test.describe("words too long for the row", () => {
  test("go on in a second line inside their segment, whole: the control is no wider than its place, and nothing scrolls", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/long"));
    const control = controlOf(page, "Mã hóa bản ghi này");
    const { item } = segmentOf(control.group, "Liên kết bí mật");
    const whole = await boxOf(control.group);
    const place = await boxOf(control.group.locator("xpath=.."));
    const segment = await boxOf(item);
    const word = await boxOf(item.getByText("Liên kết bí mật"));

    expect(whole.width).toBe(place.width);
    expect(segment.height).toBeGreaterThan(32);
    expect(word.height).toBeGreaterThanOrEqual(40);
    expect(await overflowOf(control.track)).toBe(0);
    expect(await overflowOf(item)).toBe(0);
  });

  test("a row whose words do not fit, each on a line of its own, scrolls sideways in its track with no bar drawn, and the arrows bring a segment into view", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/crowded"));
    const control = controlOf(page, "Loại tệp");
    const last = segmentOf(control.group, "Tệp khác");
    const place = await boxOf(control.group.locator("xpath=.."));
    const track = await boxOf(control.track);

    expect(track.width).toBe(place.width);
    expect(await overflowOf(control.track)).toBeGreaterThan(0);
    await expect(control.track).toHaveCSS("scrollbar-width", "none");
    expect(await hidesBarElement(control.track)).toBe(true);
    await expect(last.item).not.toBeInViewport();

    await pressTab(page);
    await page.keyboard.press("ArrowLeft");

    await expect(last.radio).toBeChecked();
    await expect(last.item).toBeInViewport();
  });
});

test.describe("in a form", () => {
  test("the form holds the choice under the name the app gave, and the next choice after a press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/in-a-form"));
    const control = controlOf(page, "Giao diện khi đọc");
    const held = async (): Promise<unknown> => {
      const entries = await page.evaluate(() => [
        ...new FormData(document.querySelector("form") ?? undefined).entries(),
      ]);
      return entries;
    };

    expect(await held()).toStrictEqual([["giao-dien", "toi"]]);

    await segmentOf(control.group, "Theo máy").item.click();

    expect(await held()).toStrictEqual([["giao-dien", "theo-may"]]);
  });
});

test.describe("disabled as a whole", () => {
  test("its label, its segments and the edge of its track are dimmed to half, once, and no segment takes the focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/disabled"));
    const control = controlOf(page, "Giao diện đã khóa");
    const { item, radio } = segmentOf(control.group, "Tối");

    await pressTab(page);

    // The fieldset has the attribute, which disables each radio button
    // it holds: a screen reader meets each as disabled.
    await expect(control.group).toHaveAttribute("disabled", "");
    await expect(radio).toBeDisabled();
    await expect(page.locator("input:focus")).toHaveCount(0);
    await expect(control.group).toHaveCSS("opacity", "1");
    await expect(control.track).toHaveCSS("opacity", "1");
    await expect(control.track).toHaveCSS(
      "border-top-color",
      await tintOf(page, "input", 50),
    );
    await expect(item).toHaveCSS("opacity", "0.5");
    await expect(control.group.getByText("Giao diện đã khóa")).toHaveCSS(
      "opacity",
      "0.5",
    );
  });
});

test.describe("in forced colors", () => {
  test("the track is drawn by its edge, and the segment that holds by an edge of its own, which no other segment has", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const control = controlOf(page, "Theme");
    const held = segmentOf(control.group, "Light").item;
    const other = segmentOf(control.group, "Dark").item;

    await expect(held).toHaveCSS("outline-style", "solid");
    await expect(held).toHaveCSS("outline-width", "1px");
    await expect(held).toHaveCSS("outline-offset", "-1px");
    await expect(held).toHaveCSS("outline-color", TRANSPARENT);
    await expect(other).toHaveCSS("outline-style", "none");

    await forceColors(page);

    await expect(held).not.toHaveCSS("outline-color", TRANSPARENT);
    await expect(other).toHaveCSS("outline-style", "none");
    await expect(control.track).toHaveCSS("border-top-style", "solid");
    await expect(control.track).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});

test.describe("a color that changes", () => {
  test("takes 150 ms, changes nothing else over time, and takes no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/theme"));
    const { item } = segmentOf(controlOf(page, "Theme").group, "Dark");

    await expect(item).toHaveCSS("transition-duration", "0.15s, 0.15s");
    await expect(item).toHaveCSS(
      "transition-property",
      "color, background-color",
    );

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(item).toHaveCSS("transition-duration", NO_TIME);
  });
});

test.describe("a label that is hidden", () => {
  test("still names the control, takes no room, and leaves the track level with the buttons beside it, as tall as they are", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "segmented-control/in-a-toolbar"),
    );
    const control = controlOf(page, "View");
    const label = await boxOf(control.group.getByText("View", { exact: true }));
    const whole = await boxOf(control.group);
    const track = await boxOf(control.track);
    const button = await boxOf(page.getByRole("button", { name: "Bold" }));
    const row = await boxOf(control.group.locator("xpath=.."));

    expect([label.width, label.height]).toStrictEqual([1, 1]);
    expect(track.top).toBe(whole.top);
    expect([track.top, track.height]).toStrictEqual([
      button.top,
      button.height,
    ]);
    expect(track.left + track.width).toBe(row.left + row.width);
  });
});

test.describe("a word too long for its line", () => {
  test("breaks in the label: the control is no wider than its place, and its track keeps its words whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "segmented-control/long-word"));
    const control = controlOf(
      page,
      "GiaoDiệnCủaỨngDụngKhôngCóKhoảngTrắngNàoĐểXuốngDòng",
    );
    const label = control.group.locator("[id$='-label']").first();
    const place = await boxOf(control.group.locator("xpath=.."));
    const whole = await boxOf(control.group);

    expect(await overflowOf(control.group)).toBe(0);
    expect(whole.width).toBeLessThanOrEqual(place.width);
    expect(await boxOf(label)).toHaveProperty("height", 40);
    expect(await overflowOf(control.track)).toBe(0);
  });
});
