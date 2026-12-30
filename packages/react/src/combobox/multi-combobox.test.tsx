import type {
  ComboboxCreate,
  ComboboxOption,
  ComboboxOptionGroup,
} from "./combobox.entry.ts";
import { MultiCombobox, comboboxRecipe } from "./combobox.entry.ts";
import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";
import { useState } from "react";

// What a MultiCombobox does as a Combobox does is tested with that
// (`combobox.test.tsx`): the two share their body.

type OnValueChange = (value: readonly string[]) => void;

/** Four cities, the third of which cannot be chosen. */
const CITIES: readonly ComboboxOption[] = [
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Đà Nẵng", value: "da-nang" },
  { disabled: true, label: "Huế", value: "hue" },
  { label: "Đồng Hới", value: "dong-hoi" },
];

/** What a combobox of these tests takes. */
interface HeldProps {
  readonly busy?: boolean;
  readonly create?: ComboboxCreate;
  readonly description?: string;
  readonly error?: string;
  readonly holds?: readonly string[];
  readonly onValueChange?: OnValueChange;
  readonly options?: readonly (ComboboxOption | ComboboxOptionGroup)[];
}

/** A combobox of several values that an app holds. */
function Held(props: HeldProps): ReactNode {
  const [value, setValue] = useState(props.holds ?? []);
  return (
    <MultiCombobox
      busy={props.busy}
      clearLabel="Xoá hết"
      create={props.create}
      description={props.description}
      emptyText="Không tìm thấy"
      error={props.error}
      label="Thành phố"
      name="cities"
      onValueChange={(next: readonly string[]) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={props.options ?? CITIES}
      placeholder="Tìm thành phố"
      removeLabel={(label: string) => `Bỏ ${label}`}
      resultsText={String}
      value={value}
    />
  );
}

/** The input of the combobox. */
function input(): HTMLElement {
  return screen.getByRole("combobox", { name: "Thành phố" });
}

/** The labels of the options in the list, in their order. */
function shown(): readonly (string | null)[] {
  return screen
    .queryAllByRole("option")
    .map((option: Element) => option.textContent);
}

/** The label of the active option, or nothing when none is. */
function active(): string | undefined {
  const id = input().getAttribute("aria-activedescendant") ?? "";
  return document.querySelector(`[id="${id}"]`)?.textContent;
}

/** The name of what has the focus, where it is said in an attribute. */
function nameWithFocus(): string | undefined {
  return document.activeElement?.getAttribute("aria-label") ?? undefined;
}

/** Waits until `holds` is true: Ark UI moves the focus, and draws, a frame after what asked for it. */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until `label` is the active option. */
async function activeIs(label: string): Promise<void> {
  await until(() => active() === label, `${label} is active`);
}

/** The names of the buttons that remove a value, in their order. */
function chips(): readonly (string | null)[] {
  return screen
    .queryAllByRole("button", { name: /^Bỏ /u })
    .map((button: Element) => button.getAttribute("aria-label"));
}

/** Waits until the list is open, or closed. */
async function listIs(open: boolean): Promise<void> {
  await until(
    () => (screen.queryByRole("listbox") !== null) === open,
    `the list is ${open ? "open" : "closed"}`,
  );
}

/** Waits until `element` has the focus. */
async function focused(element: () => Element | null): Promise<void> {
  await until(() => document.activeElement === element(), "it has the focus");
}

/** What the form around the combobox sends, under each name. */
function sentBy(container: Element): readonly unknown[] {
  return [...new FormData(container.querySelector("form") ?? undefined)];
}

describe(MultiCombobox, () => {
  it("shows each option it holds as a chip, in the order it holds them, and says how to remove it", () => {
    render(<Held holds={["dong-hoi", "ha-noi"]} />);

    expect(chips()).toStrictEqual(["Bỏ Đồng Hới", "Bỏ Hà Nội"]);
    expect(screen.getByRole("list", { name: "Thành phố" })).toBeInTheDocument();
    expect(input()).toHaveValue("");
    expect(input()).not.toHaveAttribute("placeholder");
  });

  it("shows the icon of an option in its chip, and in the list", async () => {
    expect.assertions(2);

    const user = setupUser();
    const icon = <svg data-testid="icon" />;
    render(
      <Held
        holds={["ha-noi"]}
        options={[{ icon, label: "Hà Nội", value: "ha-noi" }]}
      />,
    );

    expect(
      within(screen.getByRole("listitem")).getByTestId("icon"),
    ).toBeInTheDocument();

    await user.click(input());
    await activeIs("Hà Nội");

    expect(
      within(screen.getByRole("option")).getByTestId("icon"),
    ).toBeInTheDocument();
  });

  it("adds each option that is selected at the end, drops what was typed, and stays open", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds={["dong-hoi"]} onValueChange={onValueChange} />);
    await user.click(input());
    // Ark UI makes the option that holds the active one a frame later.
    await activeIs("Đồng Hới");
    await user.keyboard("ha n");
    await activeIs("Hà Nội");
    await user.keyboard("{Enter}");
    await until(() => shown().length > 1, "every option shows again");

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([
      "dong-hoi",
      "ha-noi",
    ]);
    expect(input()).toHaveValue("");
    expect(screen.getByRole("listbox")).toHaveAttribute(
      "aria-multiselectable",
      "true",
    );

    await user.click(screen.getByRole("option", { name: "Đồng Hới" }));

    expect(onValueChange).toHaveBeenLastCalledWith(["ha-noi"]);
  });

  it.each(["{Backspace}", "{ArrowLeft}"])(
    "goes from the start of its text to its last chip by %s, which removes nothing",
    async (key: string) => {
      expect.assertions(2);

      const user = setupUser();
      render(<Held holds={["ha-noi", "da-nang"]} />);
      input().focus();

      await user.keyboard(key);

      expect(screen.getByRole("button", { name: "Bỏ Đà Nẵng" })).toHaveFocus();
      expect(chips()).toHaveLength(2);
    },
  );

  it("keeps its chips while Backspace is held down, past the letters it removes", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held holds={["ha-noi"]} />);
    await user.click(input());
    await activeIs("Hà Nội");
    await user.keyboard("zz{Backspace>5/}");

    expect(input()).toHaveFocus();
    expect(chips()).toStrictEqual(["Bỏ Hà Nội"]);
  });

  it("moves along its chips by the arrows, Home and End, and on into the input", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held holds={["ha-noi", "da-nang", "dong-hoi"]} />);
    input().focus();
    const after = async (key: string): Promise<string | undefined> => {
      await user.keyboard(key);
      return nameWithFocus();
    };

    expect([
      await after("{ArrowLeft}"),
      await after("{ArrowLeft}"),
      await after("{ArrowRight}"),
      await after("{Home}"),
      await after("{ArrowLeft}"),
      await after("{End}"),
    ]).toStrictEqual([
      "Bỏ Đồng Hới",
      "Bỏ Đà Nẵng",
      "Bỏ Đồng Hới",
      "Bỏ Hà Nội",
      "Bỏ Hà Nội",
      undefined,
    ]);
  });

  it.each(["{Backspace}", "{Delete}", "{Enter}", " "])(
    "removes a chip by %j, and gives the focus to the next one, then to the one before, then to the input",
    async (key: string) => {
      expect.assertions(2);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <Held
          holds={["ha-noi", "da-nang", "dong-hoi"]}
          onValueChange={onValueChange}
        />,
      );
      screen.getByRole("button", { name: "Bỏ Đà Nẵng" }).focus();

      await user.keyboard(key);
      await focused(() =>
        screen.queryByRole("button", { name: "Bỏ Đồng Hới" }),
      );
      await user.keyboard(key);
      await focused(() => screen.queryByRole("button", { name: "Bỏ Hà Nội" }));
      await user.keyboard(key);
      await focused(input);

      expect(onValueChange.mock.calls).toStrictEqual([
        [["ha-noi", "dong-hoi"]],
        [["ha-noi"]],
        [[]],
      ]);
      expect(input()).toHaveAttribute("placeholder", "Tìm thành phố");
    },
  );

  it("takes a letter that is typed on a chip into its input", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held holds={["ha-noi"]} />);
    screen.getByRole("button", { name: "Bỏ Hà Nội" }).focus();

    await user.keyboard("d");

    expect(input()).toHaveFocus();
    expect(chips()).toHaveLength(1);
  });

  it("keeps a value that a search leaves out when another is selected", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    const { rerender } = render(<Held holds={["ha-noi"]} />);
    rerender(
      <Held
        onValueChange={onValueChange}
        options={[{ label: "Đà Lạt", value: "da-lat" }]}
      />,
    );
    await user.click(input());
    await listIs(true);

    await user.click(screen.getByRole("option", { name: "Đà Lạt" }));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["ha-noi", "da-lat"]);
  });

  it("busy, removes nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held busy holds={["ha-noi"]} onValueChange={onValueChange} />);
    const chip = screen.getByRole("button", { name: "Bỏ Hà Nội" });

    await user.click(chip);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(chip).toHaveAttribute("aria-disabled", "true");
  });

  it("sends each value under its name, in the order it holds them", () => {
    const { container } = render(
      <form>
        <Held holds={["dong-hoi", "ha-noi"]} />
      </form>,
    );

    expect(sentBy(container)).toStrictEqual([
      ["cities", "dong-hoi"],
      ["cities", "ha-noi"],
    ]);
  });

  it("is cleared by its button, which tells the app of no value", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <Held holds={["ha-noi", "da-nang"]} onValueChange={onValueChange} />,
    );

    await user.click(screen.getByRole("button", { name: "Xoá hết" }));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
    expect(input()).toHaveFocus();
  });

  it("names each part of its recipe on the page, but the line that stands for no option, which it then names", async () => {
    expect.assertions(2);

    const user = setupUser();
    const classNames = comboboxRecipe({ multiple: true });
    render(
      <Held
        create={{
          label: (text: string) => `Tạo “${text}”`,
          onCreate: vi.fn<(text: string) => void>(),
        }}
        description="Nơi đi."
        error="Hãy chọn."
        holds={["ha-noi"]}
        options={[
          {
            label: "Miền Bắc",
            options: [
              { description: "Thủ đô", label: "Hà Nội", value: "ha-noi" },
            ],
          },
        ]}
      />,
    );
    await user.click(input());
    await activeIs("Hà NộiThủ đô");
    await user.keyboard("ha");
    await activeIs("Hà NộiThủ đô");

    expect(unnamedParts(classNames)).toStrictEqual(["empty"]);

    cleanup();
    render(<Held options={[]} />);
    await user.click(input());
    await listIs(true);

    expect(unnamedParts(classNames)).not.toContain("empty");
  });
});
