import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";

import { Slider, sliderRecipe } from "./slider.entry.ts";
import type { SliderProps } from "./slider.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: number) => void;

// What a press on the track, a drag and a key do is the browser's own,
// and is tested in one (`apps/site/browser/slider.test.ts`): jsdom draws
// no track and moves no thumb.

/** A slider of a volume, with what a test gives it over that. */
function drawn(given: Partial<SliderProps> = {}): ReactNode {
  return createElement(Slider, {
    label: "Âm lượng",
    onValueChange: vi.fn<OnValueChange>(),
    value: 60,
    valueText: "60%",
    ...given,
  });
}

/** The native input of the slider. */
function input(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("slider");
}

/** The part of the slider that the page names `name`. */
function part(name: string): HTMLElement {
  const [found] = document.querySelectorAll<HTMLElement>(
    `[data-part="${name}"]`,
  );
  if (found === undefined) {
    throw new Error(`The slider has no part ${name}.`);
  }
  return found;
}

/** Where the two parts that show the value are moved to. */
function places(): readonly string[] {
  return ["range", "rail"].map((name: string) =>
    part(name).style.getPropertyValue("translate"),
  );
}

/** A speed that an app holds, from 0.5 to 2 by steps of 0.05. */
function Held(props: { readonly onValueChange: OnValueChange }): ReactNode {
  const [speed, setSpeed] = useState(1);
  return (
    <Slider
      label="Tốc độ đọc"
      max={2}
      min={0.5}
      onValueChange={(next: number) => {
        props.onValueChange(next);
        setSpeed(next);
      }}
      step={0.05}
      value={speed}
      valueText={`${speed}×`}
    />
  );
}

describe(Slider, () => {
  it("is a slider named by its label alone, whose value is read as text, and described by its description", () => {
    render(drawn({ description: "Chỉ áp dụng cho giọng đọc." }));

    expect(input()).toHaveAccessibleName("Âm lượng");
    expect(input()).toHaveAttribute("aria-valuetext", "60%");
    expect(input()).toHaveAccessibleDescription("Chỉ áp dụng cho giọng đọc.");
    expect(input()).toHaveAttribute("type", "range");
  });

  it("shows the value as text beside the label, which a screen reader reads from the slider alone", () => {
    render(drawn());

    expect(part("value-text")).toHaveTextContent("60%");
    expect(part("value-text")).toHaveAttribute("aria-hidden", "true");
  });

  it("holds every word in its own label, so that the words of a disabled slider are known as those of a disabled control", () => {
    render(drawn({ description: "Bật nhạc nền trước.", disabled: true }));

    expect(input().labels).toHaveLength(1);
    expect(input().labels?.[0]).toBe(part("root"));
    expect(part("root")).toContainElement(part("value-text"));
    expect(part("root")).toContainElement(part("helper-text"));
  });

  it("goes from 0 to 100 by steps of 1 unless the app says otherwise", () => {
    const { rerender } = render(drawn());

    expect([input().min, input().max, input().step]).toStrictEqual([
      "0",
      "100",
      "1",
    ]);

    rerender(drawn({ max: 2, min: 0.5, step: 0.05, value: 1.15 }));

    expect([input().min, input().max, input().step]).toStrictEqual([
      "0.5",
      "2",
      "0.05",
    ]);
    expect(input().valueAsNumber).toBe(1.15);
  });

  it.each<[string, Partial<SliderProps>, string]>([
    ["the lowest value", { value: 0 }, "-100%"],
    ["a value between", { value: 60 }, "-40%"],
    ["the highest value", { value: 100 }, "0%"],
    ["a range of its own", { max: 2, min: 1, value: 1.25 }, "-75%"],
    ["a range under zero", { max: 10, min: -10, value: 0 }, "-50%"],
    ["a value under the range", { value: -20 }, "-100%"],
    ["a value over the range", { value: 140 }, "0%"],
    ["a range that holds nothing", { max: 5, min: 5, value: 5 }, "-100%"],
  ])(
    "at %s, moves what is filled and the thumb to the same place",
    (_name: string, given: Partial<SliderProps>, place: string) => {
      render(drawn(given));

      expect(places()).toStrictEqual([place, place]);
    },
  );

  it("tells the app the new value, a number, and shows it once the app holds it", () => {
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held onValueChange={onValueChange} />);

    fireEvent.change(input(), { target: { value: "1.25" } });

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(1.25);
    expect(input()).toHaveAttribute("aria-valuetext", "1.25×");
    expect(places()).toStrictEqual(["-50%", "-50%"]);
  });

  it("shows what the app holds: a change that the app does not take changes nothing", () => {
    const onValueChange = vi.fn<OnValueChange>();
    render(drawn({ onValueChange }));

    fireEvent.change(input(), { target: { value: "80" } });

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(80);
    expect(input().valueAsNumber).toBe(60);
    expect(places()).toStrictEqual(["-40%", "-40%"]);
  });

  it.each([false, true])(
    "wears exactly the classes of its recipe on each part, and the app's own on its root, with labelHidden %j",
    (labelHidden: boolean) => {
      render(
        drawn({
          className: "max-w-80",
          description: "Chỉ áp dụng cho giọng đọc.",
          labelHidden,
        }),
      );

      expect(unnamedParts(sliderRecipe({ labelHidden }))).toStrictEqual([]);
      expect(part("root")).toHaveClass("max-w-80");
      expect(input()).toHaveAccessibleName("Âm lượng");
    },
  );

  it.each<[string, ReactNode]>([
    ["nothing", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its description has none: no part is drawn for it, and nothing describes the slider",
    (_name: string, description: ReactNode) => {
      const { container } = render(drawn({ description }));

      expect(input()).not.toHaveAttribute("aria-describedby");
      expect(
        container.querySelectorAll('[data-part="helper-text"]'),
      ).toHaveLength(0);
    },
  );

  it("when disabled has the native attribute", () => {
    render(drawn({ disabled: true }));

    expect(input()).toBeDisabled();
  });

  it.each<[string, Partial<SliderProps>, readonly (readonly string[])[]]>([
    ["with a name", { name: "am-luong" }, [["am-luong", "60"]]],
    ["with no name", {}, []],
    ["disabled", { disabled: true, name: "am-luong" }, []],
  ])(
    "%s, is sent with a form as a native input is",
    (
      _name: string,
      given: Partial<SliderProps>,
      sent: readonly (readonly string[])[],
    ) => {
      render(<form aria-label="Cài đặt">{drawn(given)}</form>);

      expect([
        ...new FormData(screen.getByRole<HTMLFormElement>("form")).entries(),
      ]).toStrictEqual(sent);
    },
  );

  describe("for the app's own use", () => {
    it("gives its ref the input, which takes the focus", () => {
      const ref = createRef<HTMLInputElement>();
      render(drawn({ ref }));

      ref.current?.focus();

      expect(ref.current).toBe(input());
      expect(input()).toHaveFocus();
    });

    it("puts its id on the input, and makes the id of its description from it", () => {
      render(drawn({ description: "Của giọng đọc.", id: "am-luong" }));

      expect(input()).toHaveAttribute("id", "am-luong");
      expect(input()).toHaveAttribute(
        "aria-describedby",
        "am-luong-description",
      );
      expect(input()).toHaveAccessibleName("Âm lượng");
      expect(input()).toHaveAccessibleDescription("Của giọng đọc.");
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(drawn({ "data-part": "của-app", "data-testid": "am-luong" }));

      expect(screen.getByTestId("am-luong")).toHaveAttribute(
        "data-part",
        "root",
      );
      expect(input()).not.toHaveAttribute("data-testid");
    });
  });
});
