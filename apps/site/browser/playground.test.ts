/**
 * The playground of a component's page: the component rendered live
 * under the first example, the controls that its props give, and the
 * JSX of what the controls set.
 */
import type { Locator, Page } from "@playwright/test";
import { colorOf, open, overflowOf, test } from "./site.ts";
import {
  copiedOn,
  docOf,
  letReadTheClipboard,
  violationsWithin,
} from "./pages.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** The components whose page has a playground. */
const WITH_PLAYGROUND = [
  "avatar",
  "badge",
  "banner",
  "button",
  "card",
  "checkbox",
  "dialog",
  "icon-button",
  "popover",
  "radio-group",
  "segmented-control",
  "select",
  "sheet",
  "skeleton",
  "spinner",
  "switch",
  "tabs",
  "text-field",
  "textarea",
  "toggle-button",
  "tooltip",
];

/** What a test reads of a playground. */
interface Playground {
  /** The JSX of what the controls set. */
  readonly code: Locator;
  /** The controls, under the component. */
  readonly controls: Locator;
  readonly frame: Locator;
  /** Where the component is rendered. */
  readonly preview: Locator;
}

/** The parts of the playground on the page. */
function playgroundOf(page: Page): Playground {
  const frame = page.locator("figure[data-playground]");
  return {
    code: frame.locator("[data-playground-code]"),
    controls: frame.locator("> div").nth(1),
    frame,
    preview: frame.locator("> div").first(),
  };
}

test.describe("the playground of a component", () => {
  test("stands under the first example of the page, with a control for each prop that its source declares as a choice, a flag or text", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const { code, controls, frame, preview } = playgroundOf(page);

    await expect(page.locator("figure + figure[data-playground]")).toHaveCount(
      1,
    );
    await expect(frame).toHaveAttribute("data-playground", "Button");
    await expect(
      controls.getByRole("radiogroup", { name: "variant" }).getByRole("radio"),
    ).toHaveCount(10);
    await expect(
      controls.getByRole("radiogroup", { name: "size" }).getByRole("radio"),
    ).toHaveCount(4);
    await expect(controls.getByRole("switch")).toHaveCount(2);
    await expect(
      controls.getByRole("textbox", { name: "children" }),
    ).toHaveValue("Save changes");
    await expect(preview.getByRole("button")).toHaveText("Save changes");
    await expect(code).toHaveText(
      '<Button variant="primary">Save changes</Button>',
    );
  });

  test("renders the component with what a control sets, and writes the JSX of it, leaving out a prop that is what the component takes by default", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const { code, controls, preview } = playgroundOf(page);
    const button = preview.getByRole("button");

    await expect(button).toHaveCSS(
      "background-color",
      await colorOf(page, "primary"),
    );

    await controls.getByText("destructive", { exact: true }).click();

    await expect(button).toHaveCSS(
      "background-color",
      await colorOf(page, "destructive"),
    );
    await expect(code).toHaveText(
      '<Button variant="destructive">Save changes</Button>',
    );

    // The variant that a button has when none is written.
    await controls.getByText("secondary", { exact: true }).click();
    await controls.getByText("lg", { exact: true }).click();
    await controls.getByRole("switch", { name: "busy" }).press("Space");
    await controls.getByRole("textbox", { name: "children" }).fill("Lưu");

    await expect(button).toHaveText("Lưu");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveCSS("min-height", "48px");
    await expect(code).toHaveText('<Button size="lg" busy>Lưu</Button>');
  });

  test("is set by the keyboard: the arrows move a choice", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/badge"));
    const { code, controls } = playgroundOf(page);

    await controls.getByRole("radio", { name: "success" }).focus();
    await page.keyboard.press("ArrowRight");

    await expect(
      controls.getByRole("radio", { name: "warning" }),
    ).toBeChecked();
    await expect(code).toHaveText('<Badge variant="warning">Saved</Badge>');
  });

  test("follows the component where the component sets its own prop: a switch that is pressed", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/switch"));
    const { code, controls, preview } = playgroundOf(page);
    const checked = controls.getByRole("switch", { name: "checked" });

    await expect(checked).toBeChecked();
    await expect(code).toContainText("  checked\n");

    await preview.getByRole("switch").press("Space");

    await expect(checked).not.toBeChecked();
    await expect(code).not.toContainText("  checked\n");
    await expect(code).toContainText("onCheckedChange={setChecked}");
  });

  test("gives each prop a line once the code is long, and copies it as it is written", async ({
    page,
  }: Fixtures) => {
    await letReadTheClipboard(page);
    await open(page, docOf("jade", "components/text-field"));
    const { code, controls, frame, preview } = playgroundOf(page);
    const written = [
      "<TextField",
      '  label="Voice name"',
      '  description="Shown in your list of voices."',
      '  error="Enter a name."',
      '  defaultValue="Sam’s voice"',
      "/>",
    ].join("\n");

    await controls
      .getByRole("textbox", { name: "error" })
      .fill("Enter a name.");

    await expect(preview.getByRole("textbox")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(code).toHaveText(written);

    await frame.getByRole("button", { name: "Copy the code" }).click();

    await expect(frame.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await copiedOn(page)).toBe(written);
  });

  test("is not on the page of a component that has none", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/status-screen"));

    await expect(page.locator("figure[data-playground]")).toHaveCount(0);
  });

  for (const name of WITH_PLAYGROUND) {
    test(`of ${name} renders its component with its controls, and fails no rule of axe`, async ({
      page,
    }: Fixtures) => {
      await open(page, docOf("violet", `components/${name}`, "dark"));
      const { code, controls, frame, preview } = playgroundOf(page);

      await expect(frame).toHaveCount(1);
      await expect(preview.locator("> *").first()).toBeVisible();
      await expect(frame.getByRole("alert")).toHaveCount(0);
      await expect(
        controls.locator("input, [role=radiogroup]").first(),
      ).toBeVisible();
      await expect(code).toHaveText(/^<[A-Z][A-Za-z]+[\s\S]*>$/u);
      expect(
        await violationsWithin(page, "figure[data-playground]"),
      ).toStrictEqual([]);
    });
  }

  test("fits a phone, where a long code scrolls within itself @coarse", async ({
    page,
  }: Fixtures) => {
    await open(page, docOf("jade", "components/button"));
    const { controls, frame } = playgroundOf(page);

    await controls.getByText("destructive-ghost", { exact: true }).click();
    await controls
      .getByRole("textbox", { name: "children" })
      .fill("Xóa vĩnh viễn giọng đọc này khỏi thư viện của bạn");

    expect(await overflowOf(page.locator("html"))).toBe(0);
    expect(await overflowOf(frame)).toBe(0);
  });
});
