import type { ReactNode, Ref } from "react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { RadioGroupVariant } from "./radio-group.entry.ts";
import { setupUser } from "@gom/vitest-config/user";

import { RadioGroup, radioGroupRecipe } from "./radio-group.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

/** Who can listen to a recording. */
type Audience = "duong-dan" | "moi-nguoi" | "toi";

type OnValueChange = (value: Audience) => void;

/** A group as it stands, and the name of the choice whose radio button Tab reaches in it. */
interface Reach {
  readonly firstDisabled: boolean;
  readonly reached: string;
  readonly value: Audience | undefined;
}

const CHOICES = [
  { label: "Chỉ mình tôi", value: "toi" },
  {
    description: "Không cần đăng nhập.",
    label: "Người có đường dẫn",
    value: "duong-dan",
  },
  { label: "Mọi người", value: "moi-nguoi" },
] as const;

/** A radio group that an app holds: it shows the choice a person makes, and tells `onValueChange` each time. */
function Held(props: {
  readonly disabled?: boolean;
  readonly holds?: Audience;
  readonly id?: string;
  readonly inputRef?: Ref<HTMLInputElement>;
  readonly label?: string;
  readonly name?: string;
  readonly onValueChange?: OnValueChange;
  readonly required?: boolean;
  readonly secondDisabled?: boolean;
}): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <RadioGroup
      disabled={props.disabled}
      id={props.id}
      label={props.label ?? "Ai được nghe"}
      name={props.name}
      onValueChange={(next: Audience) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={[
        CHOICES[0],
        { ...CHOICES[1], disabled: props.secondDisabled },
        CHOICES[2],
      ]}
      ref={props.inputRef}
      required={props.required}
      value={value}
    />
  );
}

/** The radio button named `name`. */
function radio(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("radio", { name });
}

/** The names of the radio buttons that are checked. */
function chosen(): readonly string[] {
  return screen
    .getAllByRole("radio")
    .filter((one: Element) => one.matches(":checked"))
    .map((one: Element) => one.getAttribute("value") ?? "");
}

describe(RadioGroup, () => {
  it("is a radio group named by its label alone, with a radio button for each choice, in their order", () => {
    render(
      <RadioGroup
        label="Ai được nghe"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value="toi"
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Ai được nghe" });

    expect(group.tagName).toBe("FIELDSET");
    expect(group).toBeEnabled();
    expect(group).not.toHaveAttribute("aria-invalid");
    expect(group).not.toHaveAttribute("aria-describedby");
    expect(
      within(group)
        .getAllByRole("radio")
        .map((one: Element) => one.getAttribute("value")),
    ).toStrictEqual(["toi", "duong-dan", "moi-nguoi"]);
  });

  it("names each radio button by the label of its choice alone, and describes it by the description of that choice", () => {
    render(
      <RadioGroup
        label="Ai được nghe"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value="toi"
      />,
    );

    expect(radio("Người có đường dẫn")).toHaveAccessibleDescription(
      "Không cần đăng nhập.",
    );
    expect(radio("Người có đường dẫn")).toHaveAttribute("type", "radio");
    expect(radio("Chỉ mình tôi")).not.toHaveAttribute("aria-describedby");
    expect(radio("Chỉ mình tôi")).toHaveAccessibleDescription("");
  });

  it("is described by its description, then by its error, and is invalid with one", () => {
    render(
      <RadioGroup
        description="Bạn đổi lại được."
        error="Hãy chọn một."
        label="Ai được nghe"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={undefined}
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Ai được nghe" });

    expect(group).toHaveAccessibleDescription(
      "Bạn đổi lại được. Hãy chọn một.",
    );
    expect(group).toHaveAttribute("aria-invalid", "true");
  });

  it.each<[string, ReactNode]>([
    ["nothing", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its error is not invalid, and draws no error",
    (_name: string, given: ReactNode) => {
      render(
        <RadioGroup
          description="Bạn đổi lại được."
          error={given}
          label="Ai được nghe"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value="toi"
        />,
      );

      const group = screen.getByRole("radiogroup", { name: "Ai được nghe" });

      expect(group).not.toHaveAttribute("aria-invalid");
      expect(group).toHaveAccessibleDescription("Bạn đổi lại được.");
      expect(group.lastElementChild).toBe(
        within(group).getAllByRole("radio")[0]?.closest("div"),
      );
    },
  );

  it.each<[Audience | undefined, readonly string[]]>([
    [undefined, []],
    ["toi", ["toi"]],
    ["moi-nguoi", ["moi-nguoi"]],
  ])(
    "with %j as its value, checks %j",
    (value: Audience | undefined, checked: readonly string[]) => {
      render(
        <RadioGroup
          label="Ai được nghe"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value={value}
        />,
      );

      expect(chosen()).toStrictEqual([...checked]);
    },
  );

  it.each<RadioGroupVariant>(["list", "card"])(
    "as a %s, wears exactly the classes of its recipe on each part, and the app's own on the group",
    (variant: RadioGroupVariant) => {
      render(
        <RadioGroup
          className="w-full"
          description="Bạn đổi lại được."
          error="Hãy chọn một."
          label="Ai được nghe"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          orientation="horizontal"
          value="duong-dan"
          variant={variant}
        />,
      );
      const group = screen.getByRole("radiogroup");
      const input = radio("Người có đường dẫn");
      const label = screen.getByText("Ai được nghe");
      const control = input.nextElementSibling;
      const content = control?.nextElementSibling;

      expect({
        errorText: screen.getByText("Hãy chọn một.").className,
        helperText: screen.getByText("Bạn đổi lại được.").className,
        indicator: control?.firstElementChild?.className,
        item: input.parentElement?.className,
        itemContent: content?.className,
        itemControl: control?.className,
        itemDescription: screen.getByText("Không cần đăng nhập.").className,
        itemHiddenInput: input.className,
        itemText: screen.getByText("Người có đường dẫn").className,
        label: label.className,
        list: input.parentElement?.parentElement?.className,
        root: group.className,
        text: label.parentElement?.className,
      }).toStrictEqual(
        radioGroupRecipe({
          classNames: { root: "w-full" },
          orientation: "horizontal",
          variant,
        }),
      );
      expect(
        unnamedParts(radioGroupRecipe({ orientation: "horizontal", variant })),
      ).toStrictEqual([]);
    },
  );

  it("draws each choice as a label that holds its radio button, so that a press anywhere on it chooses", () => {
    render(<Held />);

    expect(
      screen
        .getAllByRole("radio")
        .map((one: Element) => one.parentElement?.tagName),
    ).toStrictEqual(["LABEL", "LABEL", "LABEL"]);
  });

  it.each([
    ["its radio button", (): Element => radio("Người có đường dẫn")],
    ["its label", (): Element => screen.getByText("Người có đường dẫn")],
    [
      "its description",
      (): Element => screen.getByText("Không cần đăng nhập."),
    ],
  ])(
    "is chosen by a press on %s, and tells the app once",
    async (_part: string, pressed: () => Element) => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held holds="toi" onValueChange={onValueChange} />);

      await user.click(pressed());

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("duong-dan");
      expect(chosen()).toStrictEqual(["duong-dan"]);

      await user.click(pressed());

      expect(onValueChange).toHaveBeenCalledOnce();
    },
  );

  it("shows what the app holds: a press that the app does not take changes nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <RadioGroup
        label="Ai được nghe"
        onValueChange={onValueChange}
        options={CHOICES}
        value="toi"
      />,
    );

    await user.click(radio("Mọi người"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("moi-nguoi");
    expect(chosen()).toStrictEqual(["toi"]);
  });

  describe("by the keys", () => {
    it("by Tab, stops at the choice that holds, and is left by the next", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(<Held holds="duong-dan" />);

      await user.tab();

      expect(radio("Người có đường dẫn")).toHaveFocus();

      await user.tab();

      expect(document.body).toHaveFocus();
    });

    it("by Tab, stops at the first choice while none holds, which Space chooses", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held onValueChange={onValueChange} />);

      await user.tab();

      expect(radio("Chỉ mình tôi")).toHaveFocus();
      expect(onValueChange).not.toHaveBeenCalled();

      await user.keyboard(" ");

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("toi");
    });

    it.each([
      ["{ArrowDown}", "duong-dan"],
      ["{ArrowRight}", "duong-dan"],
      ["{ArrowUp}", "moi-nguoi"],
      ["{ArrowLeft}", "moi-nguoi"],
    ])(
      "%s moves from the first choice, chooses %s, and moves the focus there",
      async (key: string, value: string) => {
        expect.assertions(3);

        const user = setupUser();
        const onValueChange = vi.fn<OnValueChange>();
        render(<Held holds="toi" onValueChange={onValueChange} />);

        await user.tab();
        await user.keyboard(key);

        expect(onValueChange).toHaveBeenCalledExactlyOnceWith(value);
        expect(chosen()).toStrictEqual([value]);
        expect(document.activeElement).toHaveAttribute("value", value);
      },
    );

    it("an arrow at an end goes round by the group's own doing, with no browser to move the choice: WebKit stops at an end", () => {
      expect.assertions(4);

      const onValueChange = vi.fn<OnValueChange>();
      render(<Held holds="moi-nguoi" onValueChange={onValueChange} />);
      radio("Mọi người").focus();

      // `fireEvent` hands the key to the page alone, as a browser that
      // does nothing with it.
      expect(fireEvent.keyDown(radio("Mọi người"), { key: "ArrowDown" })).toBe(
        false,
      );
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("toi");
      expect(chosen()).toStrictEqual(["toi"]);
      expect(radio("Chỉ mình tôi")).toHaveFocus();
    });

    it("the arrows pass over a choice that is disabled", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(<Held holds="toi" secondDisabled />);

      await user.tab();
      await user.keyboard("{ArrowDown}");

      expect(chosen()).toStrictEqual(["moi-nguoi"]);

      await user.keyboard("{ArrowUp}");

      expect(chosen()).toStrictEqual(["toi"]);
    });
  });

  it("a choice that is disabled takes no press, and the others do", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="toi" onValueChange={onValueChange} secondDisabled />);

    await user.click(screen.getByText("Người có đường dẫn"));

    expect(radio("Người có đường dẫn")).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(radio("Mọi người")).toBeEnabled();
    expect(screen.getByRole("radiogroup")).toBeEnabled();
  });

  it("disabled as a whole, takes no press and no focus on any choice", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held disabled holds="toi" onValueChange={onValueChange} />);

    await user.click(screen.getByText("Mọi người"));
    await user.tab();

    expect(screen.getByRole("radiogroup")).toBeDisabled();
    expect(
      screen
        .getAllByRole("radio")
        .map((one: Element) => one.hasAttribute("disabled")),
    ).toStrictEqual([false, false, false]);
    expect(document.body).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("gives every radio button the name the app says, under which a form holds the choice", () => {
    render(
      <form aria-label="Chia sẻ">
        <Held holds="duong-dan" name="nguoi-nghe" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", { name: "Chia sẻ" });

    expect(
      screen
        .getAllByRole("radio")
        .map((one: Element) => one.getAttribute("name")),
    ).toStrictEqual(["nguoi-nghe", "nguoi-nghe", "nguoi-nghe"]);
    expect([...new FormData(form).entries()]).toStrictEqual([
      ["nguoi-nghe", "duong-dan"],
    ]);
  });

  it("with no name takes one of its own, which another group does not have: each holds its own choice", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      <>
        <Held holds="toi" />
        <Held holds="toi" label="Ai được tải về" />
      </>,
    );
    const first = screen.getByRole("radiogroup", { name: "Ai được nghe" });
    const second = screen.getByRole("radiogroup", { name: "Ai được tải về" });
    const names = screen
      .getAllByRole("radio")
      .map((one: Element) => one.getAttribute("name"));

    expect(new Set(names).size).toBe(2);
    expect(names).not.toContain("");

    await user.click(within(first).getByRole("radio", { name: "Mọi người" }));

    expect(
      within(second)
        .getAllByRole("radio")
        .map((one: Element) => one.matches(":checked")),
    ).toStrictEqual([true, false, false]);
  });

  it("with its label hidden is still named by it, and its recipe hides the label from the eye alone", () => {
    render(
      <RadioGroup
        label="Ai được nghe"
        labelHidden
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value="toi"
      />,
    );

    expect(
      screen.getByRole("radiogroup", { name: "Ai được nghe" }),
    ).toBeVisible();
    expect(screen.getByText("Ai được nghe").className).toBe(
      radioGroupRecipe({ labelHidden: true }).label,
    );
  });

  it("describes each radio button by the description of its choice, then by the description and the error of the group, for a screen reader that meets the button and not the group", () => {
    render(
      <RadioGroup
        description="Bạn đổi lại được."
        error="Hãy chọn một mục."
        label="Ai được nghe"
        onValueChange={vi.fn<OnValueChange>()}
        options={CHOICES}
        value={undefined}
      />,
    );

    expect(radio("Chỉ mình tôi")).toHaveAccessibleDescription(
      "Bạn đổi lại được. Hãy chọn một mục.",
    );
    expect(radio("Người có đường dẫn")).toHaveAccessibleDescription(
      "Không cần đăng nhập. Bạn đổi lại được. Hãy chọn một mục.",
    );
    expect(radio("Chỉ mình tôi")).not.toHaveAttribute("aria-invalid");
  });

  describe("required", () => {
    it("says so on the group and asks it of each radio button, which holds a form back while none is chosen", async () => {
      expect.assertions(5);

      const user = setupUser();
      render(
        <form aria-label="Chia sẻ">
          <Held required />
        </form>,
      );
      const form = screen.getByRole<HTMLFormElement>("form");

      expect(screen.getByRole("radiogroup")).toHaveAttribute(
        "aria-required",
        "true",
      );
      expect(
        screen
          .getAllByRole("radio")
          .map((one: Element) => one.hasAttribute("required")),
      ).toStrictEqual([true, true, true]);
      expect(form.checkValidity()).toBe(false);

      await user.click(radio("Mọi người"));

      expect(form.checkValidity()).toBe(true);
      expect(screen.getByRole("radiogroup")).not.toHaveAttribute(
        "aria-invalid",
      );
    });

    it("not required, says nothing of it, and holds no form back", () => {
      render(
        <form aria-label="Chia sẻ">
          <Held />
        </form>,
      );

      expect(screen.getByRole("radiogroup")).not.toHaveAttribute(
        "aria-required",
      );
      expect(
        screen
          .getAllByRole("radio")
          .map((one: Element) => one.hasAttribute("required")),
      ).toStrictEqual([false, false, false]);
      expect(screen.getByRole<HTMLFormElement>("form").checkValidity()).toBe(
        true,
      );
    });
  });

  describe("for the app's own use", () => {
    it.each<Reach>([
      { firstDisabled: false, reached: "Mọi người", value: "moi-nguoi" },
      { firstDisabled: false, reached: "Chỉ mình tôi", value: undefined },
      { firstDisabled: true, reached: "Người có đường dẫn", value: "toi" },
    ])(
      "gives its ref and its id to the radio button that Tab reaches: $reached, with $value as its value and its first choice disabled, $firstDisabled",
      ({ firstDisabled, reached, value }: Reach) => {
        const ref = createRef<HTMLInputElement>();
        render(
          <RadioGroup
            id="nguoi-nghe"
            label="Ai được nghe"
            onValueChange={vi.fn<OnValueChange>()}
            options={[
              { ...CHOICES[0], disabled: firstDisabled },
              CHOICES[1],
              CHOICES[2],
            ]}
            ref={ref}
            value={value}
          />,
        );

        expect(ref.current).toBe(radio(reached));
        expect(radio(reached)).toHaveAttribute("id", "nguoi-nghe");
        expect(document.querySelectorAll("input[id]")).toHaveLength(1);
      },
    );

    it("moves its ref and its id to the choice a person makes", async () => {
      expect.assertions(3);

      const user = setupUser();
      const ref = createRef<HTMLInputElement>();
      render(<Held holds="toi" id="nguoi-nghe" inputRef={ref} />);

      expect(ref.current).toBe(radio("Chỉ mình tôi"));

      await user.click(radio("Mọi người"));

      expect(ref.current).toBe(radio("Mọi người"));
      expect(document.querySelector("#nguoi-nghe")).toBe(radio("Mọi người"));
    });

    it("makes the ids of its words from its id, so that the group and each choice are still named and described", () => {
      render(
        <RadioGroup
          description="Bạn đổi lại được."
          error="Hãy chọn một mục."
          id="nguoi-nghe"
          label="Ai được nghe"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value={undefined}
        />,
      );
      const group = screen.getByRole("radiogroup", { name: "Ai được nghe" });

      expect([
        group.getAttribute("aria-labelledby"),
        group.getAttribute("aria-describedby"),
      ]).toStrictEqual([
        "nguoi-nghe-label",
        "nguoi-nghe-description nguoi-nghe-error",
      ]);
      expect(radio("Người có đường dẫn")).toHaveAttribute(
        "aria-describedby",
        "nguoi-nghe-1-description nguoi-nghe-description nguoi-nghe-error",
      );
      expect(radio("Người có đường dẫn")).toHaveAttribute("name", "nguoi-nghe");
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(
        <RadioGroup
          data-part="của-app"
          data-testid="nguoi-nghe"
          label="Ai được nghe"
          onValueChange={vi.fn<OnValueChange>()}
          options={CHOICES}
          value="toi"
        />,
      );
      const group = screen.getByRole("radiogroup");

      expect(group).toHaveAttribute("data-testid", "nguoi-nghe");
      expect(group).toHaveAttribute("data-part", "root");
      expect(radio("Chỉ mình tôi")).not.toHaveAttribute("data-testid");
    });
  });
});
