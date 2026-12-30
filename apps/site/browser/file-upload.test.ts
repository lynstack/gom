/**
 * The contract of FileUpload, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it.
 */
import type { JSHandle, Locator, Page } from "@playwright/test";
import {
  PAGES,
  addressOf,
  colorOf,
  open,
  overflowOf,
  test,
  tintOf,
} from "./site.ts";
import { forceColors, pressTab, toPartOfPixel } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** What a test reads of a file upload: the control a screen reader meets, and what a person sees of it. */
interface Parts {
  readonly area: Locator;
  readonly edge: Locator;
  readonly icon: Locator;
  readonly input: Locator;
  readonly label: Locator;
  readonly root: Locator;
}

/** The parts of the file upload whose label is `label`. */
function partsOf(page: Page, label = "Tệp đính kèm"): Parts {
  const input = page
    .getByLabel(new RegExp(`^${label}`, "u"))
    .and(page.locator("input"));
  const root = page.locator("[data-part=root]").filter({ has: input });
  return {
    area: root.locator("[data-part=dropzone]"),
    edge: root.locator("[data-part=edge]"),
    icon: root.locator("[data-part=dropzone] [data-part=icon]"),
    input,
    label: root.locator("[data-part=label]"),
    root,
  };
}

/** Opens a case of the file upload in jade and light, for what no theme changes. */
async function openCase(page: Page, name: string): Promise<void> {
  await open(page, addressOf("jade", "light", `file-upload/${name}`));
}

/** A file that a test chooses: a PDF of 3 bytes, unless it says otherwise. */
interface Chosen {
  readonly mimeType?: string;
  readonly name: string;
  readonly size?: number;
}

/** Does `press`, and chooses `files` in the window of files that it opens. */
async function choose(
  page: Page,
  press: () => Promise<void>,
  files: readonly Chosen[],
): Promise<void> {
  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    press(),
  ]);
  await chooser.setFiles(
    files.map((file: Chosen) => ({
      buffer: Buffer.alloc(file.size ?? 3),
      mimeType: file.mimeType ?? "application/pdf",
      name: file.name,
    })),
  );
}

/** A drag of images or of PDFs named `names`, of 3 bytes each, as the page meets one. */
async function dragOf(
  page: Page,
  ...names: readonly string[]
): Promise<JSHandle<DataTransfer>> {
  const drag = await page.evaluateHandle((all: readonly string[]) => {
    const dragged = new DataTransfer();
    for (const name of all) {
      const type = name.endsWith(".png") ? "image/png" : "application/pdf";
      dragged.items.add(new File(["pdf"], name, { type }));
    }
    return dragged;
  }, names);
  return drag;
}

/** The names of the files that the page lists. */
async function listedOn(page: Page): Promise<readonly string[]> {
  const names = await page
    .locator("[data-part=item-name] .sr-only")
    .allTextContents();
  return names;
}

for (const [theme, scheme] of PAGES) {
  test(`${theme} ${scheme}: its area is in card with an edge in input, and its icon in primary on a tint of it; hovered, the edge is in primary and the action underlined`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "file-upload/sizes"));
    const { area, edge, icon } = partsOf(page, "Cỡ md");

    await expect(area).toHaveCSS(
      "background-color",
      await colorOf(page, "card"),
    );
    await expect(edge).toHaveCSS("stroke", await colorOf(page, "input"));
    await expect(icon).toHaveCSS("color", await colorOf(page, "primary"));
    await expect(icon).toHaveCSS(
      "background-color",
      await tintOf(page, "primary", 10),
    );

    await area.hover();

    await expect(edge).toHaveCSS("stroke", await colorOf(page, "primary"));
    await expect(area.locator("[data-part=trigger]")).toHaveCSS(
      "text-decoration-line",
      "underline",
    );
  });

  test(`${theme} ${scheme}: while files are over it the edge is solid in primary, the area a tint of it, and the icon filled`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "file-upload/held"));
    const { area, edge, icon } = partsOf(page);
    await area.dispatchEvent("dragenter", {
      dataTransfer: await dragOf(page, "a.pdf"),
    });

    await expect(area).toHaveCSS(
      "background-color",
      await tintOf(page, "primary", 10),
    );
    await expect(edge).toHaveCSS("stroke", await colorOf(page, "primary"));
    await expect(edge).toHaveCSS("stroke-dasharray", "none");
    await expect(icon).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );
    await expect(icon).toHaveCSS(
      "color",
      await colorOf(page, "primary-foreground"),
    );
  });

  test(`${theme} ${scheme}: on keyboard focus the area has a ring of 2 px in ring, 2 px away`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "file-upload/held"));
    const { area, input } = partsOf(page);

    await pressTab(page);

    await expect(input).toBeFocused();
    await expect(area).toHaveCSS("outline-style", "solid");
    await expect(area).toHaveCSS("outline-width", "2px");
    await expect(area).toHaveCSS("outline-offset", "2px");
    await expect(area).toHaveCSS("outline-color", await colorOf(page, "ring"));
  });

  test(`${theme} ${scheme}: an error turns the edge to destructive, and a file that failed its preview`, async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf(theme, scheme, "file-upload/files"));
    const { edge, root } = partsOf(page, "Attachments");
    const failed = root
      .getByRole("listitem")
      .filter({ hasText: "Connection lost" });

    await expect(edge).toHaveCSS("stroke", await colorOf(page, "destructive"));
    await expect(failed.locator("[data-part=item-preview]")).toHaveCSS(
      "color",
      await colorOf(page, "destructive"),
    );
  });
}

test("it is a file input named by its label and its action, and described by its limits and its error", async ({
  page,
}: Fixtures) => {
  await openCase(page, "invalid");
  const { input } = partsOf(page, "Hợp đồng");

  await expect(input).toHaveAttribute("type", "file");
  await expect(input).toHaveAccessibleName("Hợp đồng Chọn tệp");
  await expect(input).toHaveAccessibleDescription(
    "PDF hoặc ảnh, tối đa 20 MB mỗi tệp anh-bia.png không phải là PDF.",
  );
});

test("a press on the area, on the label, Space and Enter each open the window of files", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const { area, input, label } = partsOf(page);

  await choose(page, async () => {
    const box = await area.boundingBox();
    await page.mouse.click((box?.x ?? 0) + 8, (box?.y ?? 0) + 40);
  }, [{ name: "mot.pdf" }]);
  await expect(page.getByRole("listitem")).toHaveCount(1);
  await choose(page, async () => {
    await label.click();
  }, [{ name: "hai.pdf" }]);
  await expect(page.getByRole("listitem")).toHaveCount(2);
  await choose(page, async () => {
    await input.press("Space");
  }, [{ name: "ba.pdf" }]);
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await choose(page, async () => {
    await input.press("Enter");
  }, [{ name: "tu.pdf" }]);
  await expect(page.getByRole("listitem")).toHaveCount(4);

  expect(await listedOn(page)).toStrictEqual([
    "mot.pdf",
    "hai.pdf",
    "ba.pdf",
    "tu.pdf",
  ]);
});

test("a file chosen, removed and chosen again is taken each time, and the focus goes back to the area", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const { area, input } = partsOf(page);

  await choose(page, async () => {
    await area.click();
  }, [{ name: "mot.pdf" }]);
  await page.getByRole("button", { name: "Xóa mot.pdf" }).press("Enter");

  await expect(page.getByRole("list")).toHaveCount(0);
  await expect(input).toBeFocused();

  await choose(page, async () => {
    await input.press("Enter");
  }, [{ name: "mot.pdf" }]);

  await expect(page.getByRole("listitem")).toHaveCount(1);
});

test("the files chosen are held to the rules, though the browser let them through", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const { area, input } = partsOf(page);

  await choose(page, async () => {
    await area.click();
  }, [
    { name: "vua.pdf", size: 20 },
    { name: "lon.pdf", size: 21 },
    { mimeType: "image/png", name: "anh.png" },
  ]);

  await expect(input).toHaveAccessibleDescription(
    "PDF, tối đa 20 byte lon.pdf: size, anh.png: type",
  );
  expect(await listedOn(page)).toStrictEqual(["vua.pdf"]);
});

test("files dropped on the area are taken, and the area is as before", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const { area } = partsOf(page);
  const dataTransfer = await dragOf(page, "mot.pdf", "hai.pdf");

  await area.dispatchEvent("dragenter", { dataTransfer });
  await expect(area).toHaveAttribute("data-dragging");
  await area.dispatchEvent("drop", { dataTransfer });

  await expect(area).not.toHaveAttribute("data-dragging");
  await expect(page.getByRole("listitem")).toHaveCount(2);
  expect(await listedOn(page)).toStrictEqual(["mot.pdf", "hai.pdf"]);
});

test("an area that takes one file keeps the first of those dropped, and says why it left the other", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held-one");
  const { area, input } = partsOf(page);

  await area.dispatchEvent("drop", {
    dataTransfer: await dragOf(page, "mot.pdf", "hai.pdf"),
  });

  await expect(input).toHaveAccessibleDescription(/hai\.pdf: count$/u);
  expect(await listedOn(page)).toStrictEqual(["mot.pdf"]);
});

test("a file dropped beside the area is not opened in place of the page, nor taken", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const prevented = await page.locator("main").evaluate((main: Element) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File(["pdf"], "mot.pdf"));
    return ["dragover", "drop"].map(
      (type: string) =>
        !main.dispatchEvent(
          new DragEvent(type, {
            bubbles: true,
            cancelable: true,
            dataTransfer,
          }),
        ),
    );
  });

  expect(prevented).toStrictEqual([true, true]);
  await expect(page.getByRole("list")).toHaveCount(0);
});

test("the arrow rises by 2 px while files are over the area, and stays with reduced motion", async ({
  page,
}: Fixtures) => {
  await openCase(page, "held");
  const { area } = partsOf(page);
  const arrow = area.locator("[data-part=arrow]");
  const dataTransfer = await dragOf(page, "mot.pdf");

  await expect(arrow).toHaveCSS("translate", "none");
  await area.dispatchEvent("dragenter", { dataTransfer });
  await expect(arrow).toHaveCSS("translate", "0px -2px");

  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect(arrow).toHaveCSS("translate", "none");
});

test("disabled, the label and the area are dimmed to half, take no pointer and no focus, and the files stay as they are", async ({
  page,
}: Fixtures) => {
  await openCase(page, "off");
  const { area, input, label, root } = partsOf(page);

  await expect(input).toBeDisabled();
  await expect(label).toHaveCSS("opacity", "0.5");
  await expect(area).toHaveCSS("opacity", "0.5");
  await expect(root.getByRole("list")).toHaveCSS("opacity", "1");

  const under = await area.evaluate((node: Element) => {
    const box = node.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + 60, box.y + box.height / 2);
    return hit !== null && node.contains(hit);
  });

  expect(under).toBe(false);

  await pressTab(page);

  await expect(
    page.getByRole("button", { name: "Xóa hoa-don.pdf" }),
  ).toBeFocused();
});

test("the area of the size sm, and a file in each state, are 64 px tall", async ({
  page,
}: Fixtures) => {
  await openCase(page, "rows");
  const { area, root } = partsOf(page);

  await expect(area).toHaveCSS("height", "64px");

  const heights = await root
    .getByRole("listitem")
    .evaluateAll((rows: readonly Element[]) =>
      rows.map(
        (row: Element) => row.getBoundingClientRect().height - row.clientTop,
      ),
    );

  expect(heights.map((height: number) => toPartOfPixel(height))).toStrictEqual([
    64, 64, 64, 64,
  ]);
});

test("a name that is too long is cut before its extension, which stays whole", async ({
  page,
}: Fixtures) => {
  await openCase(page, "long-words");
  const name = page.locator("[data-part=item-name]").first();

  expect(
    await overflowOf(name.locator("[data-part=item-name-start]")),
  ).toBeGreaterThan(0);
  expect(await overflowOf(name.locator("[data-part=item-name-end]"))).toBe(0);
  await expect(name.locator("[data-part=item-name-end]")).toHaveText(".pdf");
  await expect(page.locator("[data-part=item-group]")).toHaveCSS(
    "width",
    "256px",
  );
});

test("a copy of a file holds its whole name, once and on one line", async ({
  page,
}: Fixtures) => {
  await openCase(page, "long-words");
  const copied = await page
    .locator("[data-part=item-name]")
    .first()
    .evaluate((node: Element) => {
      const selection = getSelection();
      selection?.selectAllChildren(node);
      return selection?.toString().trim();
    });

  expect(copied).toBe(
    "bien-ban-hop-dong-hop-tac-phan-phoi-gom-su-phia-bac-2026.pdf",
  );
});

test("in a narrow column the words break, and nothing runs past the area or the column", async ({
  page,
}: Fixtures) => {
  await openCase(page, "long-words");
  const { area, root } = partsOf(page, "TệpĐínhKèm");

  expect(await overflowOf(area)).toBe(0);
  expect(await overflowOf(root)).toBe(0);
});

test("with a finger the words to drop are not shown, for nothing is dragged @coarse", async ({
  page,
}: Fixtures) => {
  await openCase(page, "sizes");

  await expect(page.locator("[data-part=drop-text]").first()).toBeHidden();
  await expect(page.locator("[data-part=trigger]").first()).toBeVisible();
});

test("a FileUploadButton opens the window of files, by a press and by the keyboard, and keeps the focus", async ({
  page,
}: Fixtures) => {
  await openCase(page, "button");
  const button = page.getByRole("button", { name: "Attach" });

  await choose(page, async () => {
    await button.click();
  }, [{ name: "mot.pdf" }]);
  await expect(page.getByRole("status").getByText("Attached: 1")).toBeVisible();
  await choose(page, async () => {
    await button.press("Enter");
  }, [{ name: "mot.pdf" }, { name: "hai.pdf" }]);

  await expect(page.getByText("Attached: 2")).toBeVisible();
  await expect(button).toBeFocused();
});

test("a part of the page takes the files dropped on it, and says so while they are over it", async ({
  page,
}: Fixtures) => {
  await openCase(page, "drop-anywhere");
  const note = page.getByText("Drop images anywhere on this note.");
  const dataTransfer = await dragOf(page, "a.png", "b.png");

  await note.dispatchEvent("dragenter", { dataTransfer });
  await expect(page.getByText("Let go to add the images.")).toBeVisible();
  await page
    .getByText("Let go to add the images.")
    .dispatchEvent("drop", { dataTransfer });

  await expect(page.getByText("Images added: 2")).toBeVisible();
});

test("in forced colors the edge is seen, and solid while files are over the area", async ({
  page,
}: Fixtures) => {
  await forceColors(page);
  await openCase(page, "held");
  const { area, edge } = partsOf(page);
  const ground = await page
    .locator("body")
    .evaluate((body: Element) => getComputedStyle(body).backgroundColor);

  await expect(edge).not.toHaveCSS("stroke", ground);
  await expect(edge).toHaveCSS("stroke-dasharray", "5px, 5px");
  await area.dispatchEvent("dragenter", {
    dataTransfer: await dragOf(page, "mot.pdf"),
  });
  await expect(edge).toHaveCSS("stroke-dasharray", "none");
});
