import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { NumberField, numberFieldRecipe } from "./number-field.entry.ts";
import type { NumberFieldProps, NumberProblem } from "./number-field.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// How a number is read, written and stepped is tested in the core, and
// its sizes and its colors in a browser
// (`apps/site/browser/number-field.test.ts`).

type OnValueChange = (value: number | undefined) => void;

/** The messages of the field of these tests. */
const MESSAGES: Readonly<Record<NumberProblem, string>> = {
  decimals: "Hãy nhập số nguyên.",
  max: "Lớn nhất là 50.000.000.",
  min: "Nhỏ nhất là 0.",
  "not-a-number": "Hãy nhập một số, ví dụ 150.000.",
};

/** The names of its two buttons. */
const NAMES = { decrementLabel: "Giảm", incrementLabel: "Tăng" };

/** What a test gives the field over the props of a price. */
type Given = Partial<NumberFieldProps>;

/** The props of a price in đồng, from 0 to fifty million, by thousands, with `given` over them. */
function price(given: Given): NumberFieldProps {
  return {
    invalidText: (problem: NumberProblem) => MESSAGES[problem],
    label: "Giá bán",
    locale: "vi-VN",
    max: 50_000_000,
    min: 0,
    onValueChange: vi.fn<OnValueChange>(),
    step: 1000,
    suffix: "đ",
    value: undefined,
    ...given,
  };
}

/** A price with `given`, which shows what these props say and nothing else. */
function fixed(given: Given): ReactNode {
  return createElement(NumberField, price(given));
}

/** A price that an app holds, as every app does. */
function Held(props: { readonly given: Given }): ReactNode {
  const { given } = props;
  const [value, setValue] = useState(given.value);
  return createElement(
    NumberField,
    price({
      ...given,
      onValueChange: (next: number | undefined): void => {
        setValue(next);
        given.onValueChange?.(next);
      },
      value,
    }),
  );
}

/** Draws a price that an app holds, and what its app is told. */
function held(given: Given = {}): ReturnType<typeof vi.fn<OnValueChange>> {
  const onValueChange = vi.fn<OnValueChange>();
  render(<Held given={{ ...given, onValueChange }} />);
  return onValueChange;
}

/** The input. */
function field(): HTMLElement {
  return screen.getByRole("textbox", { name: "Giá bán" });
}

/** Lets `ms` go by on the clock of a test that fakes it. */
function pass(ms: number): void {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

/** What a form that holds the field, with `given`, submits under its name. */
function submitted(given: Given): FormDataEntryValue | null {
  const { container } = render(<form>{fixed({ name: "gia", ...given })}</form>);
  const form = container.querySelector("form");
  return new FormData(form ?? undefined).get("gia");
}

describe(NumberField, () => {
  it("is a text field named by its label alone, which shows the number as its language writes it", () => {
    held({ value: 1_500_000 });

    expect(field()).toHaveValue("1.500.000");
    expect(field()).toBeValid();
    expect(field()).toHaveAccessibleDescription("đ");
    expect(screen.queryByRole("spinbutton")).toBeNull();
  });

  it("gives the number at each key that changes it, and leaves the text alone until the user leaves the field", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = held();

    await user.type(field(), "1500");

    expect(onValueChange.mock.calls).toStrictEqual([[1], [15], [150], [1500]]);
    expect(field()).toHaveValue("1500");

    await user.tab();

    expect(field()).toHaveValue("1.500");
  });

  it("keeps a text that is not valid, gives undefined, and says what is wrong once the user leaves the field", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onValueChange = held({ value: 12 });

    await user.type(field(), "abc");

    expect(onValueChange.mock.calls).toStrictEqual([[undefined]]);
    expect(field()).not.toHaveAttribute("aria-invalid");

    await user.tab();

    expect(field()).toHaveValue("12abc");
    expect(field()).toHaveAttribute("aria-invalid", "true");
    expect(field()).toHaveAccessibleDescription(
      "đ Hãy nhập một số, ví dụ 150.000.",
    );
  });

  it.each([
    ["1,5", "Hãy nhập số nguyên."],
    ["-5", "Nhỏ nhất là 0."],
    ["60000000", "Lớn nhất là 50.000.000."],
  ])(
    "changes nothing of %j, and says %j",
    async (typed: string, message: string) => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = held({ value: 7 });

      await user.clear(field());
      await user.type(field(), typed);
      await user.tab();

      expect(field()).toHaveValue(typed);
      expect(screen.getByText(message)).toBeVisible();
      expect(onValueChange.mock.lastCall).toStrictEqual([undefined]);
    },
  );

  it("takes its message away as soon as the text is valid, and not before", async () => {
    expect.assertions(3);

    const user = setupUser();
    held();
    await user.type(field(), "12ab");
    await user.tab();
    await user.click(field());

    await user.keyboard("{Backspace}");

    expect(field()).toHaveAttribute("aria-invalid", "true");

    await user.keyboard("{Backspace}");

    expect(field()).toBeValid();
    expect(field()).not.toHaveAttribute("aria-invalid");
  });

  it("announces its message once, and not one that the app gives in its place", async () => {
    expect.assertions(3);

    vi.useFakeTimers();
    const user = setupUser();
    const { unmount } = render(<Held given={{}} />);
    await user.type(field(), "x");
    await user.keyboard("{Enter}");
    await user.tab();
    pass(READY_AFTER_MS);

    expect(said("polite")).toStrictEqual(["Hãy nhập một số, ví dụ 150.000."]);

    unmount();
    pass(10_000);
    held({ error: "Cửa hàng chưa nhận giá này." });
    await user.type(field(), "x");
    await user.tab();
    pass(READY_AFTER_MS);

    expect(said("polite")).toStrictEqual([]);
    expect(field()).toHaveAccessibleDescription(
      "đ Cửa hàng chưa nhận giá này.",
    );
  });

  it("shows a number that the app sets in the place of what was typed, which does not come back", async () => {
    expect.assertions(3);

    const user = setupUser();
    const { rerender } = render(fixed({}));
    await user.type(field(), "abc");

    expect(field()).toHaveValue("abc");

    rerender(fixed({ value: 5000 }));

    expect(field()).toHaveValue("5.000");

    rerender(fixed({}));

    expect(field()).toHaveValue("");
  });

  it("is emptied to undefined, with no message", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = held({ value: 5 });

    await user.clear(field());
    await user.tab();

    expect(onValueChange.mock.calls).toStrictEqual([[undefined]]);
    expect(field()).toBeValid();
    expect(field()).not.toHaveAttribute("aria-invalid");
  });

  describe("its keys", () => {
    it.each([
      ["{ArrowUp}", 8000],
      ["{ArrowDown}", 7000],
      ["{PageUp}", 17_000],
      ["{PageDown}", 0],
    ])("moves 7.500 by %s to %j", async (key: string, next: number) => {
      expect.assertions(1);

      const user = setupUser();
      const onValueChange = held({ value: 7500 });

      await user.click(field());
      await user.keyboard(key);

      expect(onValueChange.mock.calls).toStrictEqual([[next]]);
    });

    it.each([
      "{Home}",
      "{End}",
      "{Shift>}{ArrowUp}{/Shift}",
      "{Alt>}{ArrowUp}{/Alt}",
    ])("leaves %s to the browser", async (key: string) => {
      expect.assertions(1);

      const user = setupUser();
      const onValueChange = held({ value: 7500 });

      await user.click(field());
      await user.keyboard(key);

      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("steps from what is typed, in the range or not, and takes its message away", async () => {
      expect.assertions(3);

      const user = setupUser();
      held();
      await user.type(field(), "60000000");
      await user.keyboard("{Enter}");

      expect(field()).toHaveAttribute("aria-invalid", "true");

      await user.keyboard("{ArrowUp}");

      expect(field()).toHaveValue("50.000.000");
      expect(field()).not.toHaveAttribute("aria-invalid");
    });

    it("says the last number that it was moved to, with its unit, once it rests", async () => {
      expect.assertions(1);

      vi.useFakeTimers();
      const user = setupUser();
      held({ value: 1000 });
      await user.click(field());

      await user.keyboard("{ArrowUp}{ArrowUp}{ArrowUp}");
      pass(250 + READY_AFTER_MS);

      expect(said("polite")).toStrictEqual(["4.000 đ"]);
    });
  });

  describe("its buttons", () => {
    it("are not there without their names", () => {
      held();

      expect(screen.queryByRole("button")).toBeNull();
    });

    it("move the number by a step, are passed by Tab, and leave the focus in the input", async () => {
      expect.assertions(5);

      const user = setupUser();
      const onValueChange = held({ ...NAMES, value: 1000 });
      await user.click(field());

      await user.click(screen.getByRole("button", { name: "Tăng" }));
      await user.click(screen.getByRole("button", { name: "Giảm" }));
      await user.click(screen.getByRole("button", { name: "Giảm" }));

      expect(onValueChange.mock.calls).toStrictEqual([[2000], [1000], [0]]);
      expect(field()).toHaveFocus();
      expect(screen.getByRole("button", { name: "Giảm" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Tăng" })).toBeEnabled();

      await user.tab();

      expect(document.body).toHaveFocus();
    });

    it("go on while they are held, each from the number before, and stop at the end", () => {
      vi.useFakeTimers();
      const onValueChange = held({ ...NAMES, max: 3000, value: 0 });
      const button = screen.getByRole("button", { name: "Tăng" });

      fireEvent.pointerDown(button, { button: 0 });
      pass(400);

      expect(field()).toHaveValue("1.000");

      pass(70);

      expect(field()).toHaveValue("2.000");

      for (const ms of [70, 70, 70, 70]) {
        pass(ms);
      }

      expect(field()).toHaveValue("3.000");
      expect(onValueChange).toHaveBeenCalledTimes(3);
    });

    it("stop when the field leaves the page while one is held", () => {
      vi.useFakeTimers();
      const onValueChange = vi.fn<OnValueChange>();
      const { unmount } = render(fixed({ ...NAMES, onValueChange }));

      fireEvent.pointerDown(screen.getByRole("button", { name: "Tăng" }), {
        button: 0,
      });
      unmount();
      pass(5000);

      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("do not compile with one name alone", () => {
      // @ts-expect-error The two buttons are named together.
      const named: NumberFieldProps = { ...price({}), decrementLabel: "Giảm" };

      expect(named.incrementLabel).toBeUndefined();
    });
  });

  describe("in a form", () => {
    it("submits its number as a program writes it, and an empty text for none", () => {
      expect(submitted({ value: 1_500_000 })).toBe("1500000");
      expect(submitted({ maxDecimals: 2, value: 1.5 })).toBe("1.5");
      expect(submitted({ value: undefined })).toBe("");
    });

    it("submits nothing while it is disabled", () => {
      expect(submitted({ disabled: true, value: 5 })).toBeNull();
    });

    it("is submitted by Enter, with the text written out", async () => {
      expect.assertions(2);

      const user = setupUser();
      const onSubmit = vi.fn<() => void>();
      render(
        <form
          onSubmit={(event: { readonly preventDefault: () => void }) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <Held given={{}} />
        </form>,
      );

      await user.type(field(), "1500{Enter}");

      expect(onSubmit).toHaveBeenCalledOnce();
      expect(field()).toHaveValue("1.500");
    });
  });

  it.each([
    [{ min: 0 }, "numeric"],
    [{ maxDecimals: 1, min: 0 }, "decimal"],
  ])(
    "with %j asks a phone for the keyboard %j",
    (given: Given, keyboard: string) => {
      held(given);

      expect(field()).toHaveAttribute("inputmode", keyboard);
    },
  );

  it.each([[{ min: -5 }], [{ min: undefined }]])(
    "with %j leaves a phone its full keyboard, since a number pad has no minus",
    (given: Given) => {
      held(given);

      expect(field()).not.toHaveAttribute("inputmode");
    },
  );

  it("wears the classes of its recipe on each part, with the app's on the field", () => {
    const { container } = render(
      fixed({
        ...NAMES,
        className: "max-w-80",
        description: "Chưa gồm thuế.",
        error: "Giá này quá thấp.",
        icon: <svg />,
        prefix: "~",
      }),
    );

    expect(
      unnamedParts(numberFieldRecipe({ classNames: { root: "max-w-80" } })),
    ).toStrictEqual([]);
    expect(container.firstElementChild).toHaveClass("max-w-80");
  });

  it("gives its input the app's ref, id, description and placeholder, and its root the data attributes", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      fixed({
        "aria-describedby": "ghi-chu",
        "data-testid": "gia",
        id: "gia-ban",
        placeholder: "150.000",
        ref,
        required: true,
      }),
    );

    expect(ref.current).toBe(field());
    expect(field()).toHaveAttribute("id", "gia-ban");
    expect(field()).toHaveAttribute(
      "aria-describedby",
      "gia-ban-suffix ghi-chu",
    );
    expect(field()).toBeRequired();
    expect(container.firstElementChild).toHaveAttribute("data-testid", "gia");
  });

  it("takes no step and no typing while it is disabled", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = held({ ...NAMES, disabled: true, value: 5 });

    await user.type(field(), "1");

    expect(field()).toBeDisabled();
    expect(screen.getByRole("button", { name: "Tăng" })).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
