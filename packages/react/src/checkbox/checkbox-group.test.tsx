import {
  CheckboxGroup,
  checkboxGroupRecipe,
  checkboxRecipe,
} from "./checkbox.entry.ts";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

/** What a person can be emailed about. */
type Event = "het" | "nghe" | "san-sang";

type OnValueChange = (value: readonly Event[]) => void;

const CHOICES = [
  { label: "Giọng đọc đã sẵn sàng", value: "san-sang" },
  { label: "Có người nghe lần đầu", value: "nghe" },
  {
    description: "Khi còn dưới một nghìn ký tự.",
    label: "Sắp hết ký tự",
    value: "het",
  },
] as const;

/** A group that an app holds: it shows what a person checks and clears, and tells `onValueChange` each time. */
function HeldGroup(props: {
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly holds?: readonly Event[];
  readonly name?: string;
  readonly onValueChange?: OnValueChange;
  readonly required?: boolean;
  readonly secondDisabled?: boolean;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? []);
  return (
    <CheckboxGroup
      busy={props.busy}
      disabled={props.disabled}
      label="Gửi email cho tôi khi"
      name={props.name}
      onValueChange={(next: readonly Event[]) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={[
        CHOICES[0],
        { ...CHOICES[1], disabled: props.secondDisabled },
        CHOICES[2],
      ]}
      required={props.required}
      value={value}
    />
  );
}

/** The checkbox named `name`. */
function checkbox(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("checkbox", { name });
}

/** The values of the checkboxes that are checked, in the order of the page. */
function checkedValues(): readonly string[] {
  return screen
    .getAllByRole("checkbox")
    .filter((one: Element) => one.matches(":checked"))
    .map((one: Element) => one.getAttribute("value") ?? "");
}

/** Whether each checkbox of the page has `attribute`, in the order of the page. */
function eachHas(attribute: string): readonly boolean[] {
  return screen
    .getAllByRole("checkbox")
    .map((one: Element) => one.hasAttribute(attribute));
}

describe(CheckboxGroup, () => {
  it("is a fieldset, a group named by its label alone, with a checkbox for each choice, in their order", () => {
    render(<HeldGroup />);

    const group = screen.getByRole("group", { name: "Gửi email cho tôi khi" });

    expect(group.tagName).toBe("FIELDSET");
    expect(group).not.toHaveAttribute("role");
    expect(
      within(group)
        .getAllByRole("checkbox")
        .map((one: Element) => one.getAttribute("value")),
    ).toStrictEqual(["san-sang", "nghe", "het"]);
  });

  it("is enabled, not invalid and not busy, and nothing describes it, when the app says none of them", () => {
    render(<HeldGroup />);

    const group = screen.getByRole("group", { name: "Gửi email cho tôi khi" });

    expect(group).toBeEnabled();
    expect(group).not.toHaveAttribute("aria-invalid");
    expect(group).not.toHaveAttribute("aria-describedby");
    expect(group).not.toHaveAttribute("aria-disabled");
  });

  it("names each checkbox by the label of its choice alone, and describes it by the description of that choice", () => {
    render(<HeldGroup />);

    expect(checkbox("Sắp hết ký tự")).toHaveAccessibleDescription(
      "Khi còn dưới một nghìn ký tự.",
    );
    expect(checkbox("Sắp hết ký tự")).not.toHaveAttribute("aria-invalid");
    expect(checkbox("Có người nghe lần đầu")).not.toHaveAttribute(
      "aria-describedby",
    );
    expect(eachHas("name")).toStrictEqual([false, false, false]);
  });

  it("is described by its description, then by its error, which stands under its checkboxes", () => {
    render(
      <CheckboxGroup
        description="Bạn đổi lại được."
        error="Hãy chọn ít nhất một mục."
        label="Gửi email cho tôi khi"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={[]}
      />,
    );

    const group = screen.getByRole("group", { name: "Gửi email cho tôi khi" });

    expect(group).toHaveAccessibleDescription(
      "Bạn đổi lại được. Hãy chọn ít nhất một mục.",
    );
    expect(group.lastElementChild).toBe(
      screen.getByText("Hãy chọn ít nhất một mục."),
    );
  });

  it("with an error, each checkbox says that it is invalid, and the group, which ARIA 1.2 gives no such state, does not", () => {
    render(
      <CheckboxGroup
        error="Hãy chọn ít nhất một mục."
        label="Gửi email cho tôi khi"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={[]}
      />,
    );

    expect(eachHas("aria-invalid")).toStrictEqual([true, true, true]);
    expect(screen.getByRole("group")).not.toHaveAttribute("aria-invalid");
  });

  it("describes each checkbox by the description of its choice, then by the description and the error of the group, for a screen reader that meets the checkbox and not the group", () => {
    render(
      <CheckboxGroup
        description="Bạn đổi lại được."
        error="Hãy chọn ít nhất một mục."
        label="Gửi email cho tôi khi"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={[]}
      />,
    );

    expect(checkbox("Có người nghe lần đầu")).toHaveAccessibleDescription(
      "Bạn đổi lại được. Hãy chọn ít nhất một mục.",
    );
    expect(checkbox("Sắp hết ký tự")).toHaveAccessibleDescription(
      "Khi còn dưới một nghìn ký tự. Bạn đổi lại được. Hãy chọn ít nhất một mục.",
    );
  });

  it("with a description and no error, describes each checkbox by the group's description, and none is invalid", () => {
    render(
      <CheckboxGroup
        description="Bạn đổi lại được."
        error={false}
        label="Gửi email cho tôi khi"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={[]}
      />,
    );

    expect(checkbox("Có người nghe lần đầu")).toHaveAccessibleDescription(
      "Bạn đổi lại được.",
    );
    expect(eachHas("aria-invalid")).toStrictEqual([false, false, false]);
  });

  it.each<[readonly Event[], readonly string[]]>([
    [[], []],
    [["nghe"], ["nghe"]],
    [
      ["het", "san-sang"],
      ["san-sang", "het"],
    ],
  ])(
    "with %j as its value, checks %j",
    (value: readonly Event[], checked: readonly string[]) => {
      render(
        <CheckboxGroup
          label="Gửi email cho tôi khi"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value={value}
        />,
      );

      expect(checkedValues()).toStrictEqual([...checked]);
    },
  );

  it("wears exactly the classes of its recipe on each part, the app's own on the group, and those of a checkbox on each choice", () => {
    render(
      <CheckboxGroup
        className="w-full"
        description="Bạn đổi lại được."
        error="Hãy chọn ít nhất một mục."
        label="Gửi email cho tôi khi"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={["het"]}
      />,
    );
    const group = screen.getByRole("group");
    const label = screen.getByText("Gửi email cho tôi khi");
    const input = checkbox("Sắp hết ký tự");

    expect({
      errorText: screen.getByText("Hãy chọn ít nhất một mục.").className,
      helperText: screen.getByText("Bạn đổi lại được.").className,
      label: label.className,
      list: input.parentElement?.parentElement?.className,
      root: group.className,
      text: label.parentElement?.className,
    }).toStrictEqual(checkboxGroupRecipe({ classNames: { root: "w-full" } }));
    expect(unnamedParts(checkboxGroupRecipe())).toStrictEqual([]);
    expect({
      control: input.nextElementSibling?.className,
      helperText: screen.getByText("Khi còn dưới một nghìn ký tự.").className,
      hiddenInput: input.className,
      label: screen.getByText("Sắp hết ký tự").className,
      root: input.parentElement?.className,
    }).toStrictEqual({
      control: checkboxRecipe().control,
      helperText: checkboxRecipe().helperText,
      hiddenInput: checkboxRecipe().hiddenInput,
      label: checkboxRecipe().label,
      root: checkboxRecipe().root,
    });
  });

  it("tells the new list in the order of its choices, whatever the order they are checked in, and without one that is cleared", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<HeldGroup onValueChange={onValueChange} />);

    await user.click(checkbox("Sắp hết ký tự"));

    expect(onValueChange).toHaveBeenLastCalledWith(["het"]);

    await user.click(screen.getByText("Giọng đọc đã sẵn sàng"));

    expect(onValueChange).toHaveBeenLastCalledWith(["san-sang", "het"]);

    await user.click(screen.getByText("Khi còn dưới một nghìn ký tự."));

    expect(onValueChange).toHaveBeenLastCalledWith(["san-sang"]);
    expect(checkedValues()).toStrictEqual(["san-sang"]);
  });

  it("shows what the app holds: a press that the app does not take changes nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <CheckboxGroup
        label="Gửi email cho tôi khi"
        onValueChange={onValueChange}
        options={CHOICES}
        value={["nghe"]}
      />,
    );

    await user.click(checkbox("Sắp hết ký tự"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["nghe", "het"]);
    expect(checkedValues()).toStrictEqual(["nghe"]);
  });

  it("stops Tab at each checkbox, which Space checks, and the arrows move nothing", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(<HeldGroup holds={["nghe"]} />);

    await user.tab();

    expect(checkbox("Giọng đọc đã sẵn sàng")).toHaveFocus();

    await user.keyboard("{ArrowDown}");

    expect(checkbox("Giọng đọc đã sẵn sàng")).toHaveFocus();

    await user.tab();
    await user.tab();
    await user.keyboard(" ");

    expect(checkbox("Sắp hết ký tự")).toHaveFocus();
    expect(checkedValues()).toStrictEqual(["nghe", "het"]);
  });

  it("gives every checkbox the name the app says, under which a form holds each choice that is checked", () => {
    render(
      <form aria-label="Thông báo">
        <HeldGroup holds={["san-sang", "het"]} name="email" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form");

    expect(
      screen
        .getAllByRole("checkbox")
        .map((one: Element) => one.getAttribute("name")),
    ).toStrictEqual(["email", "email", "email"]);
    expect([...new FormData(form).entries()]).toStrictEqual([
      ["email", "san-sang"],
      ["email", "het"],
    ]);
  });

  it("required, requires each checkbox while none is checked, and none once one is", async () => {
    expect.assertions(5);

    const user = setupUser();
    render(
      <form aria-label="Thông báo">
        <HeldGroup required />
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");

    expect(eachHas("required")).toStrictEqual([true, true, true]);
    expect(form.checkValidity()).toBe(false);
    expect(screen.getByRole("group")).not.toHaveAttribute("aria-required");

    await user.click(checkbox("Có người nghe lần đầu"));

    expect(eachHas("required")).toStrictEqual([false, false, false]);
    expect(form.checkValidity()).toBe(true);
  });

  it("not required, requires no checkbox while none is checked", () => {
    render(<HeldGroup />);

    expect(eachHas("required")).toStrictEqual([false, false, false]);
  });

  it("busy, reads as disabled, on the group and on each checkbox, which ignores a press and Space and keeps the focus", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<HeldGroup busy holds={["nghe"]} onValueChange={onValueChange} />);

    await user.click(screen.getByText("Giọng đọc đã sẵn sàng"));
    await user.keyboard(" ");

    expect(screen.getByRole("group")).toHaveAttribute("aria-disabled", "true");
    expect(eachHas("aria-disabled")).toStrictEqual([true, true, true]);
    expect(checkbox("Giọng đọc đã sẵn sàng")).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(checkedValues()).toStrictEqual(["nghe"]);
  });

  it("a choice that is disabled takes no press, and the others do", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<HeldGroup onValueChange={onValueChange} secondDisabled />);

    await user.click(screen.getByText("Có người nghe lần đầu"));

    expect(checkbox("Có người nghe lần đầu")).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(screen.getByText("Sắp hết ký tự"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["het"]);
  });

  it("disabled as a whole, takes no press and no focus on any checkbox", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<HeldGroup disabled onValueChange={onValueChange} />);

    await user.click(screen.getByText("Sắp hết ký tự"));
    await user.tab();

    expect(screen.getByRole("group")).toBeDisabled();
    expect(
      screen
        .getAllByRole("checkbox")
        .map((one: Element) => one.matches(":disabled")),
    ).toStrictEqual([true, true, true]);
    expect(document.body).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("with its label hidden is still named by it, and its recipe hides the label from the eye alone", () => {
    render(
      <CheckboxGroup
        label="Các chương"
        labelHidden
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={[]}
      />,
    );

    expect(screen.getByRole("group", { name: "Các chương" })).toBeVisible();
    expect(screen.getByText("Các chương").className).toBe(
      checkboxGroupRecipe({ labelHidden: true }).label,
    );
  });

  it("hands its app a list of the app's own, which the setter of a state of that list takes as it is", async () => {
    expect.assertions(2);

    const user = setupUser();
    const setValue = vi.fn<Dispatch<SetStateAction<Event[]>>>();
    render(
      <CheckboxGroup
        label="Gửi email cho tôi khi"
        onValueChange={setValue}
        options={CHOICES}
        value={["nghe"]}
      />,
    );

    await user.click(checkbox("Sắp hết ký tự"));

    expect(setValue).toHaveBeenCalledExactlyOnceWith(["nghe", "het"]);
    expect(Array.isArray(setValue.mock.calls[0]?.[0])).toBe(true);
  });

  describe("for the app's own use", () => {
    it("gives its ref the checkbox that Tab reaches first: the first that is not disabled", () => {
      const ref = createRef<HTMLInputElement>();
      render(
        <CheckboxGroup
          label="Gửi email cho tôi khi"
          onValueChange={vi.fn<OnValueChange>()}
          options={[{ ...CHOICES[0], disabled: true }, CHOICES[1], CHOICES[2]]}
          ref={ref}
          value={["het"]}
        />,
      );

      expect(ref.current).toBe(checkbox("Có người nghe lần đầu"));
    });

    it("puts its id on that checkbox, whose label still takes the press, and makes the ids of its words from it", async () => {
      expect.assertions(5);

      const user = setupUser();
      render(
        <CheckboxGroup
          description="Bạn đổi lại được."
          error="Hãy chọn ít nhất một mục."
          id="thong-bao"
          label="Gửi email cho tôi khi"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value={[]}
        />,
      );
      const group = screen.getByRole("group", {
        name: "Gửi email cho tôi khi",
      });

      expect(checkbox("Giọng đọc đã sẵn sàng")).toHaveAttribute(
        "id",
        "thong-bao",
      );
      expect(
        screen
          .getAllByRole("checkbox")
          .map((one: Element) => one.getAttribute("id")),
      ).toStrictEqual(["thong-bao", "thong-bao-1", "thong-bao-2"]);
      expect([
        group.getAttribute("aria-labelledby"),
        group.getAttribute("aria-describedby"),
      ]).toStrictEqual([
        "thong-bao-label",
        "thong-bao-description thong-bao-error",
      ]);
      expect(checkbox("Sắp hết ký tự")).toHaveAccessibleDescription(
        "Khi còn dưới một nghìn ký tự. Bạn đổi lại được. Hãy chọn ít nhất một mục.",
      );

      await user.click(screen.getByText("Giọng đọc đã sẵn sàng"));

      expect(checkbox("Giọng đọc đã sẵn sàng")).toHaveFocus();
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(
        <CheckboxGroup
          data-part="của-app"
          data-testid="thong-bao"
          label="Gửi email cho tôi khi"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value={[]}
        />,
      );
      const group = screen.getByRole("group");

      expect(group).toHaveAttribute("data-testid", "thong-bao");
      expect(group).toHaveAttribute("data-part", "root");
      expect(checkbox("Sắp hết ký tự")).not.toHaveAttribute("data-testid");
    });
  });
});
