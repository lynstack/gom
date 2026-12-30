import type { ReactNode, Ref } from "react";
import type {
  SegmentedControlSize,
  SegmentedControlVariant,
} from "./segmented-control.entry.ts";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import {
  SegmentedControl,
  segmentedControlRecipe,
} from "./segmented-control.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

/** How the app looks. */
type Look = "sang" | "theo-may" | "toi";

type OnValueChange = (value: Look) => void;

const LOOKS = [
  { label: "Sáng", value: "sang" },
  { label: "Tối", value: "toi" },
  { label: "Theo máy", value: "theo-may" },
] as const;

/** A segmented control that an app holds: it shows the choice a person makes, and tells `onValueChange` each time. */
function Held(props: {
  readonly disabled?: boolean;
  readonly holds?: Look;
  readonly id?: string;
  readonly inputRef?: Ref<HTMLInputElement>;
  readonly label?: string;
  readonly name?: string;
  readonly onValueChange?: OnValueChange;
  readonly secondDisabled?: boolean;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "sang");
  return (
    <SegmentedControl
      disabled={props.disabled}
      id={props.id}
      label={props.label ?? "Giao diện"}
      name={props.name}
      onValueChange={(next: Look) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={[
        LOOKS[0],
        { ...LOOKS[1], disabled: props.secondDisabled },
        LOOKS[2],
      ]}
      ref={props.inputRef}
      value={value}
    />
  );
}

/** The radio button named `name`. */
function radio(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("radio", { name });
}

/** The values of the radio buttons that are checked. */
function chosen(): readonly string[] {
  return screen
    .getAllByRole("radio")
    .filter((one: Element) => one.matches(":checked"))
    .map((one: Element) => one.getAttribute("value") ?? "");
}

describe(SegmentedControl, () => {
  it("is a radio group named by its label alone, with a radio button for each segment, in their order, of which one holds", () => {
    render(
      <SegmentedControl
        label="Giao diện"
        onValueChange={vi.fn<OnValueChange>()}
        options={LOOKS}
        value="toi"
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Giao diện" });

    expect(group.tagName).toBe("FIELDSET");
    expect(group).toBeEnabled();
    expect(
      within(group)
        .getAllByRole("radio")
        .map((one: Element) => one.getAttribute("value")),
    ).toStrictEqual(["sang", "toi", "theo-may"]);
    expect(chosen()).toStrictEqual(["toi"]);
  });

  it("has no description and no error: it holds its label and its track, and nothing describes it", () => {
    render(
      <SegmentedControl
        label="Giao diện"
        onValueChange={vi.fn<OnValueChange>()}
        options={LOOKS}
        value="toi"
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Giao diện" });

    expect(group).not.toHaveAttribute("aria-describedby");
    expect(group).not.toHaveAttribute("aria-invalid");
    expect(group.children).toHaveLength(2);
  });

  it("names each radio button by the word of its segment alone, whatever its icon holds", () => {
    render(
      <SegmentedControl
        label="Giao diện"
        onValueChange={vi.fn<OnValueChange>()}
        options={[
          { icon: <span>mặt trời</span>, label: "Sáng", value: "sang" },
          { icon: <span>mặt trăng</span>, label: "Tối", value: "toi" },
        ]}
        value="sang"
      />,
    );

    expect(radio("Sáng")).toHaveAttribute("type", "radio");
    expect(radio("Tối")).toHaveAccessibleDescription("");
    expect(screen.getByText("mặt trời").nextElementSibling).toBe(
      screen.getByText("Sáng"),
    );
  });

  it.each<[SegmentedControlSize, SegmentedControlVariant]>([
    ["sm", "outline"],
    ["md", "outline"],
    ["md", "muted"],
  ])(
    "at %s, %s, wears exactly the classes of its recipe on each part, and the app's own on the group",
    (size: SegmentedControlSize, variant: SegmentedControlVariant) => {
      render(
        <SegmentedControl
          className="w-full"
          label="Giao diện"
          onValueChange={vi.fn<OnValueChange>()}
          options={LOOKS}
          size={size}
          value="toi"
          variant={variant}
        />,
      );
      const input = radio("Tối");
      const label = screen.getByText("Giao diện");

      expect({
        item: input.parentElement?.className,
        itemHiddenInput: input.className,
        itemText: screen.getByText("Tối").className,
        label: label.className,
        list: input.parentElement?.parentElement?.className,
        root: screen.getByRole("radiogroup").className,
        text: label.parentElement?.className,
      }).toStrictEqual(
        segmentedControlRecipe({
          classNames: { root: "w-full" },
          size,
          variant,
        }),
      );
      expect(
        unnamedParts(segmentedControlRecipe({ size, variant })),
      ).toStrictEqual([]);
    },
  );

  it("draws each segment as a label that holds its radio button, so that a press anywhere on it chooses", () => {
    render(<Held />);

    expect(
      screen
        .getAllByRole("radio")
        .map((one: Element) => one.parentElement?.tagName),
    ).toStrictEqual(["LABEL", "LABEL", "LABEL"]);
  });

  it("is chosen by a press on a word, tells the app once, and tells nothing for a press on the segment that holds", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);

    await user.click(screen.getByText("Theo máy"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("theo-may");
    expect(chosen()).toStrictEqual(["theo-may"]);

    await user.click(screen.getByText("Theo máy"));

    expect(onValueChange).toHaveBeenCalledOnce();
  });

  it("shows what the app holds: a press that the app does not take changes nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <SegmentedControl
        label="Giao diện"
        onValueChange={onValueChange}
        options={LOOKS}
        value="sang"
      />,
    );

    await user.click(radio("Tối"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("toi");
    expect(chosen()).toStrictEqual(["sang"]);
  });

  describe("by the keys", () => {
    it("by Tab, stops at the segment that holds, and is left by the next", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(<Held holds="toi" />);

      await user.tab();

      expect(radio("Tối")).toHaveFocus();

      await user.tab();

      expect(document.body).toHaveFocus();
    });

    it.each([
      ["{ArrowRight}", "toi"],
      ["{ArrowDown}", "toi"],
      ["{ArrowLeft}", "theo-may"],
      ["{ArrowUp}", "theo-may"],
    ])(
      "%s moves from the first segment, chooses %s, and moves the focus there",
      async (key: string, value: string) => {
        expect.assertions(3);

        const user = setupUser();
        const onValueChange = vi.fn<OnValueChange>();
        render(<Held onValueChange={onValueChange} />);

        await user.tab();
        await user.keyboard(key);

        expect(onValueChange).toHaveBeenCalledExactlyOnceWith(value);
        expect(chosen()).toStrictEqual([value]);
        expect(document.activeElement).toHaveAttribute("value", value);
      },
    );

    it("makes its track, which scrolls, no stop of Tab of its own, since Firefox stops at what scrolls, and gives it no tabindex while it is disabled", () => {
      const { rerender } = render(<Held />);
      const track = screen
        .getByRole("radiogroup")
        .querySelector("[data-part='list']");

      expect(track).toHaveAttribute("tabindex", "-1");

      rerender(<Held disabled />);

      expect(track).not.toHaveAttribute("tabindex");
    });

    it("an arrow at an end goes round by the control's own doing, with no browser to move the choice: WebKit stops at an end", () => {
      expect.assertions(4);

      const onValueChange = vi.fn<OnValueChange>();
      render(<Held onValueChange={onValueChange} />);
      radio("Sáng").focus();

      // `fireEvent` hands the key to the page alone, as a browser that
      // does nothing with it.
      expect(fireEvent.keyDown(radio("Sáng"), { key: "ArrowLeft" })).toBe(
        false,
      );
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("theo-may");
      expect(chosen()).toStrictEqual(["theo-may"]);
      expect(radio("Theo máy")).toHaveFocus();
    });

    it("the arrows pass over a segment that is disabled", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(<Held secondDisabled />);

      await user.tab();
      await user.keyboard("{ArrowRight}");

      expect(chosen()).toStrictEqual(["theo-may"]);

      await user.keyboard("{ArrowLeft}");

      expect(chosen()).toStrictEqual(["sang"]);
    });
  });

  it("a segment that is disabled takes no press, and the others do", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} secondDisabled />);

    await user.click(screen.getByText("Tối"));

    expect(radio("Tối")).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(radio("Theo máy")).toBeEnabled();
    expect(screen.getByRole("radiogroup")).toBeEnabled();
  });

  it("disabled as a whole, takes no press and no focus on any segment", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held disabled onValueChange={onValueChange} />);

    await user.click(screen.getByText("Theo máy"));
    await user.tab();

    expect(screen.getByRole("radiogroup")).toBeDisabled();
    expect(document.body).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("gives every radio button the name the app says, under which a form holds the choice", () => {
    render(
      <form aria-label="Cài đặt">
        <Held holds="toi" name="giao-dien" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", { name: "Cài đặt" });

    expect(
      screen
        .getAllByRole("radio")
        .map((one: Element) => one.getAttribute("name")),
    ).toStrictEqual(["giao-dien", "giao-dien", "giao-dien"]);
    expect([...new FormData(form).entries()]).toStrictEqual([
      ["giao-dien", "toi"],
    ]);
  });

  it("with no name takes one of its own, which another control does not have: each holds its own choice", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      <>
        <Held />
        <Held label="Giao diện khi đọc" />
      </>,
    );
    const first = screen.getByRole("radiogroup", { name: "Giao diện" });
    const second = screen.getByRole("radiogroup", {
      name: "Giao diện khi đọc",
    });
    const names = screen
      .getAllByRole("radio")
      .map((one: Element) => one.getAttribute("name"));

    expect(new Set(names).size).toBe(2);
    expect(names).not.toContain("");

    await user.click(within(first).getByRole("radio", { name: "Tối" }));

    expect(
      within(second)
        .getAllByRole("radio")
        .map((one: Element) => one.matches(":checked")),
    ).toStrictEqual([true, false, false]);
  });

  it("with its label hidden is still named by it, and its recipe hides the label from the eye alone", () => {
    render(
      <SegmentedControl
        label="Giao diện"
        labelHidden
        onValueChange={vi.fn<OnValueChange>()}
        options={LOOKS}
        value="sang"
      />,
    );

    expect(screen.getByRole("radiogroup", { name: "Giao diện" })).toBeVisible();
    expect(screen.getByText("Giao diện").className).toBe(
      segmentedControlRecipe({ labelHidden: true }).label,
    );
  });

  describe("for the app's own use", () => {
    it("gives its ref and its id to the radio button that Tab reaches, the segment that holds, and moves them with the choice", async () => {
      expect.assertions(5);

      const user = setupUser();
      const ref = createRef<HTMLInputElement>();
      render(<Held holds="toi" id="giao-dien" inputRef={ref} />);

      expect(ref.current).toBe(radio("Tối"));
      expect(radio("Tối")).toHaveAttribute("id", "giao-dien");

      await user.click(radio("Theo máy"));

      expect(ref.current).toBe(radio("Theo máy"));
      expect(document.querySelector("#giao-dien")).toBe(radio("Theo máy"));
      expect(document.querySelectorAll("input[id]")).toHaveLength(1);
    });

    it("makes the ids of its words from its id, so that the control and each segment are still named", () => {
      render(
        <SegmentedControl
          id="giao-dien"
          label="Giao diện"
          onValueChange={vi.fn<OnValueChange>()}
          options={LOOKS}
          value="sang"
        />,
      );
      const group = screen.getByRole("radiogroup", { name: "Giao diện" });

      expect(group).toHaveAttribute("aria-labelledby", "giao-dien-label");
      expect(radio("Tối")).toHaveAttribute(
        "aria-labelledby",
        "giao-dien-1-label",
      );
      expect(radio("Tối")).toHaveAttribute("name", "giao-dien");
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(
        <SegmentedControl
          data-part="của-app"
          data-testid="giao-dien"
          label="Giao diện"
          onValueChange={vi.fn<OnValueChange>()}
          options={LOOKS}
          value="sang"
        />,
      );
      const group = screen.getByRole("radiogroup");

      expect(group).toHaveAttribute("data-testid", "giao-dien");
      expect(group).toHaveAttribute("data-part", "root");
      expect(radio("Sáng")).not.toHaveAttribute("data-testid");
    });
  });
});
