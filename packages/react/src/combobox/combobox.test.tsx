import type { ComboboxCreate, ComboboxOption } from "./combobox.entry.ts";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { Combobox } from "./combobox.entry.ts";
import type { ReactNode } from "react";
import { expectLogged } from "@gom/vitest-config/log";
import { setupUser } from "@gom/vitest-config/user";

// Where the list stands, how it looks, where the focus goes on Tab and
// what an input method writes are tested in a browser
// (`apps/site/browser/combobox.test.ts`): jsdom lays nothing out.

type OnValueChange = (value: string | undefined) => void;

/** Four cities, the third of which cannot be chosen. */
const CITIES: readonly ComboboxOption[] = [
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Đà Nẵng", value: "da-nang" },
  { disabled: true, label: "Huế", value: "hue" },
  { label: "Đồng Hới", value: "dong-hoi" },
];

/** What a cleared combobox tells its app. */
const NOTHING = undefined;

/** What a combobox of these tests takes. */
interface HeldProps {
  readonly busy?: boolean;
  readonly create?: ComboboxCreate;
  readonly description?: string;
  readonly disabled?: boolean;
  readonly error?: string;
  readonly filter?: "none";
  readonly loadingText?: string;
  readonly onQueryChange?: (text: string) => void;
  readonly holds?: string;
  readonly onValueChange?: OnValueChange;
  readonly options?: readonly ComboboxOption[];
  readonly required?: boolean;
}

/** The words that every combobox needs. */
function found(count: number): string {
  return `${count} thành phố`;
}

/** A combobox that an app holds: it shows the choice a person makes, and tells `onValueChange` each time. */
function Held(props: HeldProps): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <Combobox
      busy={props.busy}
      clearLabel="Xoá lựa chọn"
      create={props.create}
      description={props.description}
      disabled={props.disabled}
      emptyText="Không tìm thấy"
      error={props.error}
      filter={props.filter}
      label="Thành phố"
      loadingText={props.loadingText}
      name="city"
      onQueryChange={props.onQueryChange}
      onValueChange={(next: string | undefined) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      options={props.options ?? CITIES}
      placeholder="Tìm thành phố"
      required={props.required}
      resultsText={found}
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

/** Waits until the list is open, or closed. */
async function listIs(open: boolean): Promise<void> {
  await until(
    () => (screen.queryByRole("listbox") !== null) === open,
    `the list is ${open ? "open" : "closed"}`,
  );
}

/** What the form around the combobox sends, under each name. */
function sentBy(container: Element): readonly unknown[] {
  return [...new FormData(container.querySelector("form") ?? undefined)];
}

describe(Combobox, () => {
  it("is a text input named by its label, which says that it has a list, shows the label of the option that holds, and has no list in the page", () => {
    render(<Held holds="da-nang" />);

    expect(input().tagName).toBe("INPUT");
    expect(input()).toHaveValue("Đà Nẵng");
    expect(input()).toHaveAttribute("aria-expanded", "false");
    expect(input()).toHaveAttribute("aria-autocomplete", "list");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("is described by its description, then its error, and is invalid with one", () => {
    render(<Held description="Nơi đi." error="Hãy chọn." />);

    expect(input()).toHaveAccessibleDescription("Nơi đi. Hãy chọn.");
    expect(input()).toBeInvalid();
  });

  it("opened by a press, shows every option though it holds one, says which holds, and names its list by the label", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(<Held holds="da-nang" />);

    await user.click(input());
    await listIs(true);
    const list = screen.getByRole("listbox", { name: "Thành phố" });

    expect(shown()).toStrictEqual(["Hà Nội", "Đà Nẵng", "Huế", "Đồng Hới"]);
    expect(
      within(list).getByRole("option", { selected: true }),
    ).toHaveTextContent("Đà Nẵng");
    expect(input()).toHaveAttribute("aria-controls", list.id);
    expect(input()).toHaveFocus();
  });

  it("typed in, shows the options that match, with the first one active, and Enter selects it, once", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);

    await user.click(input());
    await user.keyboard("da n");
    await activeIs("Đà Nẵng");

    expect(shown()).toStrictEqual(["Đà Nẵng"]);

    await user.keyboard("{Enter}");
    await listIs(false);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("da-nang");
    expect(input()).toHaveValue("Đà Nẵng");
    expect(input()).toHaveFocus();
  });

  it("selects the option that a person presses, and no option that is disabled", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);
    await user.click(input());
    await listIs(true);

    await user.click(screen.getByRole("option", { name: "Huế" }));

    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("option", { name: "Đồng Hới" }));
    await listIs(false);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dong-hoi");
  });

  it("shows what the app holds when the app does not take the choice", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(
      <Combobox
        emptyText="Không tìm thấy"
        label="Thành phố"
        onValueChange={vi.fn<(value: string) => void>()}
        options={CITIES}
        resultsText={found}
        value="ha-noi"
      />,
    );
    await user.click(input());
    await listIs(true);

    await user.click(screen.getByRole("option", { name: "Đà Nẵng" }));
    await listIs(false);

    expect(input()).toHaveValue("Hà Nội");
  });

  it("left by Escape, drops what was typed, shows the option that holds again, and tells the app nothing", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    await user.click(input());
    // Ark UI makes the option that holds the active one a frame later.
    await activeIs("Hà Nội");
    await user.clear(input());
    await user.keyboard("zz");

    expect(screen.getByText("Không tìm thấy")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await listIs(false);

    expect(input()).toHaveValue("Hà Nội");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("left by Escape with its text emptied, keeps the option that holds", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    await user.click(input());
    await activeIs("Hà Nội");
    await user.clear(input());

    await user.keyboard("{Escape}");
    await listIs(false);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(input()).toHaveValue("Hà Nội");
  });

  it("shows the icon of the option that holds beside its label, and not beside what is typed", async () => {
    expect.assertions(2);

    const user = setupUser();
    const icon = <svg data-testid="icon" />;
    render(
      <Held
        holds="ha-noi"
        options={[{ icon, label: "Hà Nội", value: "ha-noi" }]}
      />,
    );

    expect(screen.getByTestId("icon")).toBeInTheDocument();

    await user.click(input());
    await activeIs("Hà Nội");
    await user.keyboard("zz");
    await until(() => shown().length === 0, "nothing is found");

    expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
  });

  it("selects the first option that a text finds on an Enter that comes before Ark UI has made it the active one", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);
    await user.click(input());
    fireEvent.change(input(), { target: { value: "dong" } });
    await listIs(true);
    input().removeAttribute("aria-activedescendant");

    fireEvent.keyDown(input(), { key: "Enter" });
    await listIs(false);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dong-hoi");
  });

  it("selects nothing on such an Enter where the app searches, whose options may be those of the text before", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held filter="none" onValueChange={onValueChange} />);
    await user.click(input());
    await user.keyboard("zz");
    await activeIs("Hà Nội");
    input().removeAttribute("aria-activedescendant");

    fireEvent.keyDown(input(), { key: "Enter" });

    expect(onValueChange).not.toHaveBeenCalled();
    expect(input()).toHaveValue("zz");
  });

  it("makes the first option the active one for a letter that every option has, which leaves the list as it was", async () => {
    expect.assertions(1);

    const user = setupUser();
    const options = [
      { label: "An", value: "an" },
      { label: "Lan", value: "lan" },
    ];
    render(<Held holds="lan" options={options} />);
    await user.click(input());
    await activeIs("Lan");
    await user.keyboard("a");
    await activeIs("An");

    expect(shown()).toStrictEqual(["An", "Lan"]);
  });

  it("keeps a text that finds nothing on Enter, to be corrected", async () => {
    expect.assertions(2);

    const user = setupUser();
    render(<Held />);
    await user.click(input());
    await user.keyboard("zz{Enter}");

    expect(input()).toHaveValue("zz");
    expect(screen.getByText("Không tìm thấy")).toBeInTheDocument();
  });

  it.each([
    ["left", "{Tab}"],
    ["given Enter", "{Enter}"],
  ])(
    "with its text emptied and then %s, has nothing selected",
    async (_name: string, key: string) => {
      expect.assertions(2);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(<Held holds="ha-noi" onValueChange={onValueChange} />);
      await user.click(input());
      // Ark UI makes the option that holds the active one a frame later.
      await activeIs("Hà Nội");
      await user.clear(input());

      await user.keyboard(key);
      await listIs(false);

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith(NOTHING);
      expect(input()).toHaveValue("");
    },
  );

  it("has no active option once its text is emptied again, so that Enter clears it and does not select what the text had found", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    await user.click(input());
    await activeIs("Hà Nội");
    await user.clear(input());
    await user.keyboard("d");
    await activeIs("Đà Nẵng");
    await user.keyboard("{Backspace}");
    await until(() => active() === undefined, "no option is active");

    await user.keyboard("{Enter}");
    await listIs(false);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(NOTHING);
  });

  it("with its text emptied and an option active, Enter selects that option, and clears nothing", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);
    await user.click(input());
    // Ark UI makes the option that holds the active one a frame later.
    await activeIs("Hà Nội");
    await user.clear(input());
    await user.keyboard("{ArrowDown}{ArrowDown}");
    await until(() => active() !== undefined, "an option is active");
    const label = active();

    await user.keyboard("{Enter}");
    await listIs(false);

    expect(input()).toHaveValue(label);
  });

  it("is cleared by its button, which then leaves the page, and gives the focus to the input", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held holds="ha-noi" onValueChange={onValueChange} />);

    await user.click(screen.getByRole("button", { name: "Xoá lựa chọn" }));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(NOTHING);
    expect(input()).toHaveFocus();
    expect(
      screen.queryByRole("button", { name: "Xoá lựa chọn" }),
    ).not.toBeInTheDocument();
  });

  it("tells the app what is typed, and that it is dropped, and not the label of what is selected", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onQueryChange = vi.fn<(text: string) => void>();
    render(<Held onQueryChange={onQueryChange} />);
    await user.click(input());
    await user.keyboard("da");
    await activeIs("Đà Nẵng");

    await user.keyboard("{Enter}");
    await listIs(false);

    expect(onQueryChange.mock.calls).toStrictEqual([["d"], ["da"], [""]]);
  });

  it("keeps the label of the option that holds when a search leaves it out of the options", () => {
    const { rerender } = render(<Held holds="ha-noi" />);

    rerender(<Held holds="ha-noi" options={[]} />);

    expect(input()).toHaveValue("Hà Nội");
  });

  it("warns in development of a value that none of its options has", () => {
    render(<Held holds="nowhere" />);

    expect(input()).toHaveValue("");

    expectLogged("warn", /has the value "nowhere"/u);
  });

  it("with filter none shows the options as the app passes them, and while they load says so in place of an empty list", async () => {
    expect.assertions(3);

    const user = setupUser();
    const { rerender } = render(<Held filter="none" />);
    await user.click(input());
    await user.keyboard("zz");
    // Ark UI makes the first option the active one a frame later.
    await activeIs("Hà Nội");

    expect(shown()).toHaveLength(CITIES.length);

    rerender(<Held filter="none" loadingText="Đang tìm…" options={[]} />);
    await until(
      () => !input().hasAttribute("aria-activedescendant"),
      "Ark UI has let go of the option that left",
    );

    expect(screen.getByRole("listbox")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Đang tìm…")).toBeInTheDocument();
  });

  it("creates what is typed when no option has that name, and selects nothing itself", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onCreate = vi.fn<(text: string) => void>();
    const onValueChange = vi.fn<OnValueChange>();
    render(
      <Held
        create={{ label: (text: string) => `Tạo “${text}”`, onCreate }}
        onValueChange={onValueChange}
      />,
    );
    await user.click(input());
    await user.keyboard("đà nẵng");
    await activeIs("Đà Nẵng");

    expect(shown()).toStrictEqual(["Đà Nẵng"]);

    await user.clear(input());
    await user.keyboard(" Đà Lạt ");
    await activeIs("Tạo “Đà Lạt”");
    await user.keyboard("{Enter}");
    await listIs(false);

    expect(onCreate).toHaveBeenCalledExactlyOnceWith("Đà Lạt");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(input()).toHaveValue("");
  });

  it("sends its value under its name, and nothing when it is disabled", () => {
    const { container, rerender } = render(
      <form>
        <Held holds="da-nang" />
      </form>,
    );

    expect(sentBy(container)).toStrictEqual([["city", "da-nang"]]);

    rerender(
      <form>
        <Held disabled holds="da-nang" />
      </form>,
    );

    expect(sentBy(container)).toStrictEqual([]);
  });

  it("asks for a selection while it is required and has none, and not for a text", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(<Held required />);

    expect(input()).toHaveAttribute("aria-required", "true");
    expect(input()).toBeRequired();

    await user.click(input());
    await user.keyboard("da n");
    await activeIs("Đà Nẵng");
    await user.keyboard("{Enter}");
    await listIs(false);

    expect(input()).not.toHaveAttribute("required");
  });

  it("busy, keeps the focus, opens nothing and changes nothing", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held busy holds="ha-noi" onValueChange={onValueChange} />);

    await user.click(input());
    await user.keyboard("da{ArrowDown}{Enter}");
    await user.click(screen.getByRole("button", { name: "Xoá lựa chọn" }));

    expect(input()).toHaveValue("Hà Nội");
    expect(input()).toHaveAttribute("aria-disabled", "true");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("closes when it becomes busy while it is open, and stays closed after", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { rerender } = render(<Held />);
    await user.click(input());
    await listIs(true);

    rerender(<Held busy />);
    await listIs(false);

    expect(input()).toHaveAttribute("aria-expanded", "false");

    rerender(<Held />);

    expect(input()).toHaveAttribute("aria-expanded", "false");
  });

  it("disabled, takes no focus, and neither do its buttons", () => {
    render(<Held disabled holds="ha-noi" />);

    expect(input()).toBeDisabled();

    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled();
    }
  });

  it("gives its ref and its id to the input, and its data attributes to its root", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <Combobox
        data-testid="city"
        emptyText="Không tìm thấy"
        id="city"
        label="Thành phố"
        onValueChange={vi.fn<(value: string) => void>()}
        options={CITIES}
        ref={ref}
        resultsText={found}
        value={undefined}
      />,
    );

    expect(ref.current).toBe(input());
    expect(input()).toHaveAttribute("id", "city");
    expect(container.firstElementChild).toHaveAttribute("data-testid", "city");
  });

  it("says how many options a search found once the user stops typing", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held />);
    await user.click(input());
    await user.keyboard("da");

    await expect(
      screen.findByText("1 thành phố", undefined, { timeout: 3000 }),
    ).resolves.toBeInTheDocument();
  });
});
