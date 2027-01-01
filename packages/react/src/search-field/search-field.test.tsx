import type { ReactNode, SyntheticEvent } from "react";
import { SearchField, searchFieldRecipe } from "./search-field.entry.ts";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type Told = (value: string) => void;

/** A search field that an app holds: it shows what a person types. */
function Held(props: {
  readonly busy?: boolean;
  readonly onSearch?: Told;
  readonly onValueChange?: Told;
}): ReactNode {
  const [value, setValue] = useState("");
  return (
    <SearchField
      busy={props.busy}
      label="Tìm khách"
      name="tim"
      onSearch={props.onSearch}
      onValueChange={(next: string) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      value={value}
    />
  );
}

/** The input of the search field. */
function input(): HTMLElement {
  return screen.getByRole("searchbox", { name: "Tìm khách" });
}

describe(SearchField, () => {
  it("is a search box named by its label, whose Enter a phone writes as a search", () => {
    render(<Held />);

    expect(input()).toHaveAttribute("type", "search");
    expect(input()).toHaveAttribute("enterkeyhint", "search");
    expect(input()).toBeEnabled();
  });

  it("tells the app what it holds after each key, and when it is emptied", async () => {
    expect.assertions(1);

    const onValueChange = vi.fn<Told>();
    const user = setupUser();
    render(<Held onValueChange={onValueChange} />);

    await user.type(input(), "ấm");
    await user.clear(input());

    expect(onValueChange.mock.calls).toStrictEqual([["ấ"], ["ấm"], [""]]);
  });

  it("hands the text to onSearch on Enter, and on no other key", async () => {
    expect.assertions(2);

    const onSearch = vi.fn<Told>();
    const user = setupUser();
    render(<Held onSearch={onSearch} />);

    await user.type(input(), "lan");

    expect(onSearch).not.toHaveBeenCalled();

    await user.keyboard("{Enter}");

    expect(onSearch.mock.calls).toStrictEqual([["lan"]]);
  });

  it("does not search by the Enter that ends a word being composed", () => {
    const onSearch = vi.fn<Told>();
    render(<Held onSearch={onSearch} />);

    fireEvent.keyDown(input(), { isComposing: true, key: "Enter" });

    expect(onSearch).not.toHaveBeenCalled();
  });

  it("submits its form by Enter, with its text under its name", async () => {
    expect.assertions(1);

    const sent: unknown[] = [];
    const user = setupUser();
    render(
      <form
        onSubmit={(event: SyntheticEvent<HTMLFormElement>) => {
          event.preventDefault();
          sent.push(new FormData(event.currentTarget).get("tim"));
        }}
      >
        <Held />
      </form>,
    );

    await user.type(input(), "lan{Enter}");

    expect(sent).toStrictEqual(["lan"]);
  });

  it("while busy shows a spinner that no screen reader meets, and still takes typing", async () => {
    expect.assertions(3);

    const user = setupUser();
    const { container, rerender } = render(<Held />);

    expect(container.querySelector("[data-part='spinner']")).toBeNull();

    rerender(<Held busy />);

    expect(
      container.querySelector("[data-part='spinner'] svg"),
    ).toHaveAttribute("aria-hidden", "true");

    await user.type(input(), "a");

    expect(input()).toHaveValue("a");
  });

  it("is disabled when the app says so", () => {
    render(
      <SearchField
        disabled
        label="Tìm khách"
        onValueChange={vi.fn<Told>()}
        value=""
      />,
    );

    expect(input()).toBeDisabled();
  });

  it("gives its input to a ref and takes its id there, and the app's classes and data on its root", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <SearchField
        className="max-w-80"
        data-part="của tôi"
        data-testid="tim"
        id="tim"
        label="Tìm khách"
        onValueChange={vi.fn<Told>()}
        ref={ref}
        value=""
      />,
    );

    expect(ref.current).toBe(input());
    expect(input()).toHaveAttribute("id", "tim");

    const root = container.firstElementChild;

    expect(root).toBe(screen.getByTestId("tim"));
    expect(root).toHaveAttribute("data-part", "root");
    expect(root).toHaveAttribute(
      "class",
      searchFieldRecipe({ classNames: { root: "max-w-80" } }).root,
    );
  });

  it("wears the classes of its recipe on each part, at each size", () => {
    render(
      <SearchField
        busy
        label="Tìm khách"
        onValueChange={vi.fn<Told>()}
        size="compact"
        value="lan"
      />,
    );

    expect(unnamedParts(searchFieldRecipe({ size: "compact" }))).toStrictEqual(
      [],
    );
  });
});
