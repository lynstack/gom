import type { ReactNode, SyntheticEvent } from "react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { expectLogged } from "@gom/vitest-config/log";
import { setupUser } from "@gom/vitest-config/user";

import { Select, selectRecipe } from "./select.entry.ts";
import type { SelectOption, SelectOptionGroup } from "./select.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: string) => void;

// Where the list stands, how wide and how tall it is, what the pointer
// does over it, and how it looks are tested in a browser
// (`apps/site/browser/select.test.ts`): jsdom lays nothing out.

/** Four cities, the third of which cannot be chosen: two start with D once their marks are off. */
const CITIES: readonly SelectOption[] = [
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Đà Nẵng", value: "da-nang" },
  { disabled: true, label: "Huế", value: "hue" },
  { label: "Đồng Hới", value: "dong-hoi" },
];

/** Voices in two groups, each under the language they read in. */
const VOICES: readonly SelectOptionGroup[] = [
  {
    label: "Tiếng Việt",
    options: [
      { label: "Lan", value: "lan" },
      { label: "Minh", value: "minh" },
    ],
  },
  { label: "English", options: [{ label: "Ava", value: "ava" }] },
];

/** A select that an app holds, as every app does: it shows the choice a person makes, and tells `onValueChange` each time. */
function Held(props: {
  readonly busy?: boolean;
  readonly className?: string;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label?: ReactNode;
  readonly labelHidden?: boolean;
  readonly name?: string;
  readonly onValueChange?: OnValueChange;
  readonly options?: readonly (SelectOption | SelectOptionGroup)[];
  readonly placeholder?: string;
  readonly required?: boolean;
}): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <Select
      busy={props.busy}
      className={props.className}
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label ?? "Thành phố"}
      labelHidden={props.labelHidden}
      name={props.name}
      onValueChange={(next: string) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={props.options ?? CITIES}
      placeholder={props.placeholder}
      required={props.required}
      value={value}
    />
  );
}

/** The trigger of the select named `name`. */
function trigger(name = "Thành phố"): HTMLElement {
  return screen.getByRole("combobox", { name });
}

/**
 * Waits until `holds` is true: Ark UI moves the focus, and takes a list
 * out of the page, a frame after what asked for it.
 */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until `element` has the focus. */
async function focused(element: Element): Promise<void> {
  await until(
    () => document.activeElement === element,
    "the element has the focus",
  );
}

/** The list of the select named `name`, once it is open and has the focus. */
async function opened(name = "Thành phố"): Promise<HTMLElement> {
  const list = await screen.findByRole("listbox", { name });
  await focused(list);
  return list;
}

/** Waits until no list is in the page. */
async function gone(): Promise<void> {
  await until(
    () => screen.queryByRole("listbox") === null,
    "the list has left the page",
  );
}

/** The words of the option of `list` that has the focus, or nothing when none has. */
function optionWithFocus(list: Element): string | undefined {
  const id = list.getAttribute("aria-activedescendant");
  const option =
    id === null ? undefined : document.querySelector(`[id="${id}"]`);
  return option?.textContent;
}

/** What the form in `container` holds under `name`, as it would send it: nothing when it has no such name. */
function sentBy(container: Element, name: string): unknown {
  return new FormData(container.querySelector("form") ?? undefined).get(name);
}

/** The words of what names `group`, a group of options. */
function headingOf(group: Element): string | undefined {
  const id = group.getAttribute("aria-labelledby") ?? "";
  return document.querySelector(`[id="${id}"]`)?.textContent;
}

/** The names that the form in `container` would send a value under. */
function namesSentBy(container: Element): readonly string[] {
  return [...new FormData(container.querySelector("form") ?? undefined).keys()];
}

/** What `element` says of itself to a screen reader, each by its attribute. */
function saysOf(
  element: Element,
  names: readonly string[],
): readonly (string | null)[] {
  return names.map((name: string) => element.getAttribute(name));
}

describe(Select, () => {
  it("closed, is a button that says it is a combobox with a list to open, named by its label alone, and shows the option that holds", () => {
    const { baseElement } = render(<Held holds="da-nang" />);

    expect(trigger().tagName).toBe("BUTTON");
    expect(
      saysOf(trigger(), ["type", "aria-haspopup", "aria-expanded"]),
    ).toStrictEqual(["button", "listbox", "false"]);
    expect(trigger()).toHaveTextContent(/^Đà Nẵng$/u);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(baseElement.children).toHaveLength(1);
  });

  it("with nothing chosen shows its placeholder, and says so to its recipe", () => {
    render(<Held placeholder="Chọn một thành phố" />);

    expect(trigger()).toHaveTextContent(/^Chọn một thành phố$/u);
    expect(trigger()).toHaveAttribute("data-placeholder-shown");
  });

  it("with a choice shows no placeholder", () => {
    render(<Held holds="ha-noi" placeholder="Chọn một thành phố" />);

    expect(trigger()).toHaveTextContent(/^Hà Nội$/u);
    expect(trigger()).not.toHaveAttribute("data-placeholder-shown");
  });

  it.each([
    ["at rest", { busy: false, disabled: false }, false],
    ["busy", { busy: true, disabled: false }, true],
    ["disabled", { busy: false, disabled: true }, true],
  ])(
    "%s, says on its root whether the whole of it is disabled, which its words are dimmed with",
    (
      _name: string,
      state: { readonly busy: boolean; readonly disabled: boolean },
      said: boolean,
    ) => {
      const { container } = render(
        <Held busy={state.busy} disabled={state.disabled} />,
      );

      expect(
        container.firstElementChild?.matches("[aria-disabled='true']"),
      ).toBe(said);
    },
  );

  it("with no description and no error is not invalid, and nothing describes it", () => {
    render(<Held />);

    expect(trigger()).toHaveAttribute("aria-invalid", "false");
    expect(trigger()).not.toHaveAttribute("aria-describedby");
    expect(trigger()).toHaveAccessibleDescription("");
  });

  it("with an error is invalid, and is described by its description, then its error", () => {
    render(
      <Held
        description="Giọng đọc theo vùng này."
        error="Hãy chọn một thành phố."
      />,
    );

    expect(trigger()).toHaveAttribute("aria-invalid", "true");
    expect(trigger()).toHaveAccessibleDescription(
      "Giọng đọc theo vùng này. Hãy chọn một thành phố.",
    );
    expect(screen.getByText("Hãy chọn một thành phố.")).toBeVisible();
  });

  it.each<[string, ReactNode]>([
    ["undefined", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its error is not invalid, and draws no error",
    (_name: string, error: ReactNode) => {
      const { container } = render(<Held error={error} />);

      expect(trigger()).toHaveAttribute("aria-invalid", "false");
      expect(trigger()).not.toHaveAttribute("aria-describedby");
      expect(container.querySelectorAll("[id$='-error']")).toHaveLength(0);
    },
  );

  it("opened by a press, is a list named by the label, with its options in their order, which says the one that holds and the one that cannot be chosen", async () => {
    expect.assertions(5);

    const user = setupUser();
    render(<Held holds="da-nang" />);

    await user.click(trigger());
    const list = await opened();
    const options = within(list).getAllByRole("option");

    expect(saysOf(trigger(), ["aria-expanded", "aria-controls"])).toStrictEqual(
      ["true", list.id],
    );
    expect(options.map((option: Element) => option.textContent)).toStrictEqual([
      "Hà Nội",
      "Đà Nẵng",
      "Huế",
      "Đồng Hới",
    ]);
    expect(
      options.map((option: Element) => option.getAttribute("aria-selected")),
    ).toStrictEqual(["false", "true", "false", "false"]);
    expect(
      options.map(
        (option: Element) => option.getAttribute("aria-disabled") === "true",
      ),
    ).toStrictEqual([false, false, true, false]);
    expect(optionWithFocus(list)).toBe("Đà Nẵng");
  });

  it("draws its list at the end of the page, outside what holds the select", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { container } = render(<Held />);

    await user.click(trigger());
    const list = await opened();

    expect(list.parentElement?.parentElement).toBe(document.body);
    expect(container).not.toContainElement(list);
  });

  it("opened by a press with nothing chosen, gives no option the focus", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held />);

    await user.click(trigger());

    expect(optionWithFocus(await opened())).toBeUndefined();
  });

  it("tells the app the option that a person presses, once, then leaves the page, shows the choice and gives the focus back to its trigger", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    await user.click(trigger());
    await opened();

    await user.click(screen.getByRole("option", { name: "Đồng Hới" }));
    await gone();
    await focused(trigger());

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dong-hoi");
    expect(trigger()).toHaveTextContent(/^Đồng Hới$/u);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(document.body.children).toHaveLength(1);
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  it("shows what the app holds, and not what was pressed, when the app does not take it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <Select
        label="Thành phố"
        onValueChange={onValueChange}
        options={CITIES}
        value="ha-noi"
      />,
    );
    await user.click(trigger());
    await opened();

    await user.click(screen.getByRole("option", { name: "Đà Nẵng" }));
    await gone();

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("da-nang");
    expect(trigger()).toHaveTextContent(/^Hà Nội$/u);
  });

  it("takes no press on an option that cannot be chosen, and stays open", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);
    await user.click(trigger());
    const list = await opened();

    await user.click(screen.getByRole("option", { name: "Huế" }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(list).toBeInTheDocument();
  });

  it.each([
    ["Escape", "escape"],
    ["a press beside it", "beside"],
    ["a press on its trigger", "trigger"],
  ] as const)(
    "closed by %s, tells the app nothing, leaves the page, and gives the focus back to its trigger",
    async (_name: string, way: "beside" | "escape" | "trigger") => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held holds="ha-noi" onValueChange={onValueChange} />);
      await user.click(trigger());
      await opened();
      await user.keyboard("{ArrowDown}");
      const ways = {
        beside: async (): Promise<void> => {
          await user.click(document.documentElement);
        },
        escape: async (): Promise<void> => {
          await user.keyboard("{Escape}");
        },
        trigger: async (): Promise<void> => {
          await user.click(trigger());
        },
      };

      await ways[way]();
      await gone();
      await focused(trigger());

      expect(onValueChange).not.toHaveBeenCalled();
      expect(trigger()).toHaveTextContent(/^Hà Nội$/u);
      expect(document.body.children).toHaveLength(1);
    },
  );

  it.each([
    ["{Enter}", "Hà Nội"],
    [" ", "Hà Nội"],
    ["{ArrowDown}", "Hà Nội"],
    ["{ArrowUp}", "Đồng Hới"],
  ])(
    "opened by the key %j on its trigger, has the focus on the option that holds, or with none on %s",
    async (key: string, end: string) => {
      expect.assertions(2);

      const user = setupUser();
      render(
        <>
          <Held holds="da-nang" label="Nơi đi" />
          <Held label="Nơi đến" />
        </>,
      );

      trigger("Nơi đi").focus();
      await user.keyboard(key);
      const first = await opened("Nơi đi");
      await until(
        () => optionWithFocus(first) !== undefined,
        "an option has the focus",
      );

      expect(optionWithFocus(first)).toBe("Đà Nẵng");

      await user.keyboard("{Escape}");
      await gone();
      trigger("Nơi đến").focus();
      await user.keyboard(key);
      const second = await opened("Nơi đến");
      await until(
        () => optionWithFocus(second) !== undefined,
        "an option has the focus",
      );

      expect(optionWithFocus(second)).toBe(end);
    },
  );

  it("closed, chooses by the right and left arrows, Home, End and a letter without opening, passes over an option that cannot be chosen, and stops at each end", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    trigger().focus();

    await user.keyboard("{ArrowLeft}");
    await user.keyboard("{ArrowRight}");
    await user.keyboard("{ArrowRight}");
    await user.keyboard("{ArrowRight}");
    await user.keyboard("{Home}");
    await user.keyboard("{End}");
    await user.keyboard("{ArrowLeft}");
    await user.keyboard("h");

    expect(onValueChange.mock.calls).toStrictEqual([
      ["da-nang"],
      ["dong-hoi"],
      ["ha-noi"],
      ["dong-hoi"],
      ["da-nang"],
      ["ha-noi"],
    ]);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("open, moves by the arrows over an option that cannot be chosen, stops at each end, goes to an end by Home and End, and chooses nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    trigger().focus();
    await user.keyboard("{Enter}");
    const list = await opened();
    const after = async (key: string): Promise<string | undefined> => {
      await user.keyboard(key);
      return optionWithFocus(list);
    };

    expect([
      await after("{ArrowUp}"),
      await after("{ArrowDown}"),
      await after("{ArrowDown}"),
      await after("{ArrowDown}"),
      await after("{Home}"),
      await after("{End}"),
      await after("{ArrowUp}"),
    ]).toStrictEqual([
      "Hà Nội",
      "Đà Nẵng",
      "Đồng Hới",
      "Đồng Hới",
      "Hà Nội",
      "Đồng Hới",
      "Đà Nẵng",
    ]);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("goes to the option whose label starts with a typed letter, whatever the marks of its letters: d finds Đà Nẵng, then Đồng Hới, and passes by Huế, which cannot be chosen", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held holds="ha-noi" />);
    trigger().focus();
    await user.keyboard("{Enter}");
    const list = await opened();
    const after = async (key: string): Promise<string | undefined> => {
      await user.keyboard(key);
      return optionWithFocus(list);
    };

    // The same letter typed again goes on to the next option that starts with it.
    expect([
      await after("d"),
      await after("d"),
      await after("d"),
    ]).toStrictEqual(["Đà Nẵng", "Đồng Hới", "Đà Nẵng"]);
  });

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])(
    "chooses the option that has the focus by %s, closes, and gives the focus back to its trigger",
    async (_name: string, key: string) => {
      expect.assertions(2);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held holds="ha-noi" onValueChange={onValueChange} />);
      trigger().focus();
      await user.keyboard("{ArrowDown}");
      const list = await opened();
      await until(
        () => optionWithFocus(list) !== undefined,
        "an option has the focus",
      );
      await user.keyboard("{ArrowDown}");

      await user.keyboard(key);
      await gone();
      await focused(trigger());

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("da-nang");
      expect(trigger()).toHaveTextContent(/^Đà Nẵng$/u);
    },
  );

  it("keeps the focus in its list by Tab, and stays open", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held holds="ha-noi" />);
    await user.click(trigger());
    const list = await opened();

    await user.tab();

    expect(list).toHaveFocus();
    expect(list).toBeInTheDocument();
  });

  it("draws options under a heading as a group that the heading names", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(<Held holds="minh" label="Giọng đọc" options={VOICES} />);

    await user.click(trigger("Giọng đọc"));
    const list = await opened("Giọng đọc");
    const groups = within(list).getAllByRole("group");

    expect(
      groups.map((group: Element) => [
        headingOf(group),
        [...group.querySelectorAll("[role='option']")].map(
          (option: Element) => option.textContent,
        ),
      ]),
    ).toStrictEqual([
      ["Tiếng Việt", ["Lan", "Minh"]],
      ["English", ["Ava"]],
    ]);
    expect(within(list).getByRole("group", { name: "English" })).toBe(
      groups[1],
    );
    expect(trigger("Giọng đọc")).toHaveTextContent(/^Minh$/u);
  });

  it("draws the icon of an option in the list, and in the trigger for the one that holds, and the check on that one alone", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      <Held
        holds="minh"
        label="Người nói"
        options={[
          {
            icon: <svg aria-hidden="true" data-testid="lan" />,
            label: "Lan",
            value: "lan",
          },
          {
            icon: <svg aria-hidden="true" data-testid="minh" />,
            label: "Minh",
            value: "minh",
          },
        ]}
      />,
    );

    expect(within(trigger("Người nói")).getByTestId("minh")).toBe(
      trigger("Người nói").firstElementChild,
    );

    await user.click(trigger("Người nói"));
    const list = await opened("Người nói");
    const [lan, minh] = within(list).getAllByRole("option");

    expect([lan?.firstElementChild, minh?.firstElementChild]).toStrictEqual([
      within(list).getByTestId("lan"),
      within(list).getByTestId("minh"),
    ]);
    expect([
      lan?.querySelectorAll("[data-part='item-indicator']").length,
      minh?.querySelectorAll("[data-part='item-indicator']").length,
    ]).toStrictEqual([0, 1]);
  });

  it("takes the focus at a press that gives it none, as that of a pointer in Safari, and still has it once that press closes the list", async () => {
    expect.assertions(2);

    render(<Held holds="ha-noi" />);

    // A click with no press of the pointer before it moves no focus.
    fireEvent.click(trigger());
    await opened();

    fireEvent.click(trigger());

    expect(trigger()).toHaveFocus();

    await gone();

    expect(trigger()).toHaveFocus();
  });

  it("takes the focus when its label is pressed, and does not open", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held />);

    await user.click(screen.getByText("Thành phố"));

    expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
  });

  it("names each of two selects by its own label, and describes each by its own error", () => {
    render(
      <>
        <Held error="Thiếu nơi đi." label="Nơi đi" />
        <Held error="Thiếu nơi đến." label="Nơi đến" />
      </>,
    );

    expect(trigger("Nơi đi")).toHaveAccessibleDescription("Thiếu nơi đi.");
    expect(trigger("Nơi đến")).toHaveAccessibleDescription("Thiếu nơi đến.");
  });

  it("wears exactly the classes of its recipe on each part, with the app's on its root, and each part carries its name", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { container } = render(
      <Held
        className="max-w-80"
        description="Giọng đọc theo vùng này."
        error="Hãy chọn một giọng."
        holds="lan"
        label="Giọng đọc"
        options={VOICES}
      />,
    );
    await user.click(trigger("Giọng đọc"));
    await opened("Giọng đọc");

    expect(container.firstElementChild?.className).toBe(
      selectRecipe({ classNames: { root: "max-w-80" } }).root,
    );
    expect(
      unnamedParts(selectRecipe({ classNames: { root: "max-w-80" } })),
    ).toStrictEqual([]);
  });

  it("with its label hidden is still named by it, and wears the classes of a hidden label", () => {
    render(<Held description="Giọng đọc theo vùng này." labelHidden />);
    const hidden = selectRecipe({ labelHidden: true });

    expect(screen.getByText("Thành phố").tagName).toBe("LABEL");
    expect(screen.getByText("Thành phố").className).toBe(hidden.label);
    expect(screen.getByText("Thành phố").parentElement?.className).toBe(
      hidden.text,
    );
    expect(trigger()).toHaveAccessibleDescription("Giọng đọc theo vùng này.");
  });

  it("gives its trigger to a ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Select
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        options={CITIES}
        ref={ref}
        value={undefined}
      />,
    );

    expect(ref.current).toBe(trigger());
  });

  it("with an id of the app's own wears it on its trigger, and makes the ids of its words from it", () => {
    render(
      <Select
        description="Giọng đọc theo vùng này."
        error="Hãy chọn một thành phố."
        id="thanh-pho"
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        options={CITIES}
        value={undefined}
      />,
    );

    expect(trigger()).toHaveAttribute("id", "thanh-pho");
    expect(trigger()).toHaveAttribute("aria-labelledby", "thanh-pho-label");
    expect(trigger()).toHaveAttribute(
      "aria-describedby",
      "thanh-pho-description thanh-pho-error",
    );
    expect(screen.getByText("Thành phố")).toHaveAttribute(
      "id",
      "thanh-pho-label",
    );
  });

  it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
    const { container } = render(
      <Select
        data-part="của-app"
        data-testid="thanh-pho"
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        options={CITIES}
        value={undefined}
      />,
    );

    expect(container.firstElementChild).toHaveAttribute(
      "data-testid",
      "thanh-pho",
    );
    expect(container.firstElementChild).toHaveAttribute("data-part", "root");
    expect(container.firstElementChild).toContainElement(trigger());
  });

  it("warns in development for a value that no option has, and shows its placeholder", () => {
    render(
      <Select
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        options={CITIES}
        placeholder="Chọn một thành phố"
        value="sai-gon"
      />,
    );

    expectLogged(
      "warn",
      'Gốm: a Select has the value "sai-gon", which none of its options has, so it shows its placeholder. Pass the value of one of its options, or undefined while nothing is selected.',
    );

    expect(trigger()).toHaveTextContent(/^Chọn một thành phố$/u);
    expect(trigger()).toHaveAttribute("data-placeholder-shown");
  });

  it("types its value by its options, so that the app's own setter takes a choice with no cast", () => {
    type City = "da-nang" | "ha-noi";
    const set = vi.fn<(city: City) => void>();
    const typed = [
      <Select
        key="typed"
        label="Thành phố"
        onValueChange={set}
        options={[
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Đà Nẵng", value: "da-nang" },
        ]}
        value="ha-noi"
      />,
      <Select
        key="unknown"
        label="Thành phố"
        onValueChange={set}
        options={[{ label: "Hà Nội", value: "ha-noi" }]}
        // @ts-expect-error A value is one that an option can have.
        value="sai-gon"
      />,
    ];

    expect(typed).toHaveLength(2);
  });

  it("does not compile with what would be a second way: options as children, a value of its own, a list held open", () => {
    const wrong = [
      // @ts-expect-error The options are `options`.
      <Select key="children" label="Thành phố" options={CITIES} value="hue">
        <option>Huế</option>
      </Select>,
      <Select
        // @ts-expect-error The app holds the value.
        defaultValue="hue"
        key="default"
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        options={CITIES}
        value={undefined}
      />,
      <Select
        key="open"
        label="Thành phố"
        onValueChange={vi.fn<OnValueChange>()}
        // @ts-expect-error The select opens and closes itself.
        open
        options={CITIES}
        value={undefined}
      />,
    ];

    expect(wrong).toHaveLength(3);
  });

  describe("in a form", () => {
    it("holds its choice in a hidden select that the eye and a screen reader pass by, which the form sends under its name", async () => {
      expect.assertions(5);

      const user = setupUser();
      const { container } = render(
        <form>
          <Held holds="ha-noi" name="city" />
        </form>,
      );
      const hidden = container.querySelector("select");

      expect(hidden).toHaveAttribute("aria-hidden", "true");
      expect(hidden).toHaveAttribute("tabindex", "-1");
      expect(sentBy(container, "city")).toBe("ha-noi");

      await user.click(trigger());
      await opened();
      await user.click(screen.getByRole("option", { name: "Đà Nẵng" }));
      await gone();

      expect(sentBy(container, "city")).toBe("da-nang");
      expect(
        within(container)
          .getAllByRole("option", { hidden: true })
          .map((option: Element) => [
            option.getAttribute("value"),
            option.hasAttribute("disabled"),
          ]),
      ).toStrictEqual([
        ["ha-noi", false],
        ["da-nang", false],
        ["hue", true],
        ["dong-hoi", false],
      ]);
    });

    it("with no name is not sent", () => {
      const { container } = render(
        <form>
          <Held holds="ha-noi" />
        </form>,
      );

      expect(container.querySelector("select")).not.toHaveAttribute("name");
      expect(container.querySelector("select")).toHaveValue("ha-noi");
    });

    it("that needs a choice says so, and its hidden select is required, invalid and not sent while nothing is chosen", () => {
      const { container } = render(
        <form>
          <Held name="city" required />
        </form>,
      );
      const hidden = container.querySelector("select");

      expect(trigger()).toHaveAttribute("aria-required", "true");
      expect(hidden).toBeRequired();
      expect(hidden).toBeInvalid();
      expect(namesSentBy(container)).toStrictEqual([]);
    });

    it("reset, tells the app the choice it was first drawn with, and the form holds what it then shows", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      const { container } = render(
        <form>
          <Held holds="ha-noi" name="city" onValueChange={onValueChange} />
          <button type="reset">Đặt lại</button>
        </form>,
      );
      await user.click(trigger());
      await opened();
      await user.click(screen.getByRole("option", { name: "Đồng Hới" }));
      await gone();

      await user.click(screen.getByRole("button", { name: "Đặt lại" }));

      expect(onValueChange.mock.calls).toStrictEqual([
        ["dong-hoi"],
        ["ha-noi"],
      ]);
      expect(trigger()).toHaveTextContent(/^Hà Nội$/u);
      expect(sentBy(container, "city")).toBe("ha-noi");
    });

    it("reset, when it was first drawn with no choice, tells the app nothing and keeps its choice, which the form still holds", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      const { container } = render(
        <form>
          <Held name="city" onValueChange={onValueChange} />
          <button type="reset">Đặt lại</button>
        </form>,
      );
      await user.click(trigger());
      await opened();
      await user.click(screen.getByRole("option", { name: "Đồng Hới" }));
      await gone();

      await user.click(screen.getByRole("button", { name: "Đặt lại" }));

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dong-hoi");
      expect(trigger()).toHaveTextContent(/^Đồng Hới$/u);
      expect(sentBy(container, "city")).toBe("dong-hoi");
    });

    it("reset with nothing chosen, still has nothing to send once the reset is over", async () => {
      expect.assertions(2);

      const user = setupUser();
      const { container } = render(
        <form>
          <Held name="city" />
          <button type="reset">Đặt lại</button>
        </form>,
      );

      expect(namesSentBy(container)).toStrictEqual([]);

      await user.click(screen.getByRole("button", { name: "Đặt lại" }));
      // The browser selects the first option of a select that it resets.
      await until(
        () => namesSentBy(container).length === 0,
        "the hidden select holds no choice",
      );

      expect(namesSentBy(container)).toStrictEqual([]);
    });

    it("does not submit its form by Enter: Enter opens the list", async () => {
      expect.assertions(1);

      const user = setupUser();
      const sent = vi.fn<(event: SyntheticEvent) => void>(
        (event: SyntheticEvent) => {
          event.preventDefault();
        },
      );
      render(
        <form onSubmit={sent}>
          <Held holds="ha-noi" name="city" />
        </form>,
      );
      trigger().focus();

      await user.keyboard("{Enter}");
      await opened();

      expect(sent).not.toHaveBeenCalled();
    });
  });

  describe("when busy", () => {
    it("says that it is disabled, shows a spinner where its arrow was, and keeps the focus", async () => {
      expect.assertions(4);

      const user = setupUser();
      render(<Held busy holds="ha-noi" />);

      await user.tab();

      expect(trigger()).toHaveFocus();
      expect(trigger()).toHaveAttribute("aria-disabled", "true");
      expect(trigger()).toBeEnabled();
      expect(
        trigger().querySelector("[data-part='indicator'] svg"),
      ).toHaveClass("animate-spinner");
    });

    it("ignores a press and the keys", async () => {
      expect.assertions(2);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held busy holds="ha-noi" onValueChange={onValueChange} />);

      await user.click(trigger());
      await user.keyboard("{Enter}");
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowRight}");
      await user.keyboard("d");

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("is still sent with its form", () => {
      const { container } = render(
        <form>
          <Held busy holds="ha-noi" name="city" />
        </form>,
      );

      expect(sentBy(container, "city")).toBe("ha-noi");
    });
  });

  describe("when disabled", () => {
    it("takes no focus and no press, and is not sent with its form", async () => {
      expect.assertions(5);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      const { container } = render(
        <form>
          <Held
            disabled
            holds="ha-noi"
            name="city"
            onValueChange={onValueChange}
          />
        </form>,
      );

      await user.tab();
      await user.click(trigger());

      expect(trigger()).toBeDisabled();
      expect(trigger()).not.toHaveFocus();
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
      expect(onValueChange).not.toHaveBeenCalled();
      expect(sentBy(container, "city")).toBeNull();
    });
  });
});
