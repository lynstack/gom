import type { ReactNode, RefCallback } from "react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { Checkbox, checkboxRecipe } from "./checkbox.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnCheckedChange = (checked: boolean) => void;

/** A checkbox that an app holds: it is checked when a person checks it, and tells `onCheckedChange` each time. */
function Held(props: {
  readonly holds?: boolean | "indeterminate";
  readonly onCheckedChange?: OnCheckedChange;
}): ReactNode {
  const [checked, setChecked] = useState(props.holds ?? false);
  return (
    <Checkbox
      checked={checked}
      description="Lần sau bạn không cần nhập mã."
      label="Nhớ thiết bị này"
      onCheckedChange={(next: boolean) => {
        setChecked(next);
        props.onCheckedChange?.(next);
      }}
    />
  );
}

/** The checkbox named `name`. */
function checkbox(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("checkbox", { name });
}

describe(Checkbox, () => {
  it("is a native checkbox named by its label alone, and described by its description, then by its error, with which it is invalid", () => {
    render(
      <Checkbox
        checked={false}
        description="Lần sau bạn không cần nhập mã."
        error="Hãy thử lại."
        label="Nhớ thiết bị này"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = checkbox("Nhớ thiết bị này");

    expect(element).toHaveAccessibleDescription(
      "Lần sau bạn không cần nhập mã. Hãy thử lại.",
    );
    expect(element).toHaveAttribute("type", "checkbox");
    expect(element).toHaveAttribute("aria-invalid", "true");
  });

  it("is enabled, not required and not busy, and has no name, when the app says none of them", () => {
    render(
      <Checkbox
        checked={false}
        label="Nhớ thiết bị này"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = checkbox("Nhớ thiết bị này");

    expect(element).toBeEnabled();
    expect(element).not.toBeRequired();
    expect(element).not.toHaveAttribute("aria-disabled");
    expect(element).not.toHaveAttribute("name");
  });

  it("has no description when the app gives none, and is not invalid", () => {
    render(
      <Checkbox
        checked={false}
        label="Nhớ thiết bị này"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = checkbox("Nhớ thiết bị này");

    expect(element).not.toHaveAttribute("aria-describedby");
    expect(element).not.toHaveAttribute("aria-invalid");
    expect(element).toHaveAccessibleDescription("");
  });

  it.each<[string, ReactNode]>([
    ["nothing", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its error is not invalid, and draws no error",
    (_name: string, given: ReactNode) => {
      render(
        <Checkbox
          checked={false}
          description="Lần sau bạn không cần nhập mã."
          error={given}
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );

      const element = checkbox("Nhớ thiết bị này");

      expect(element).not.toHaveAttribute("aria-invalid");
      expect(element).toHaveAccessibleDescription(
        "Lần sau bạn không cần nhập mã.",
      );
      expect(
        screen.getByText("Lần sau bạn không cần nhập mã.").nextElementSibling,
      ).toBeNull();
    },
  );

  it.each<[boolean | "indeterminate", boolean, boolean]>([
    [false, false, false],
    [true, true, false],
    ["indeterminate", false, true],
  ])(
    "with checked %j, its input is checked %j and mixed %j",
    (given: boolean | "indeterminate", checked: boolean, mixed: boolean) => {
      render(
        <Checkbox
          checked={given}
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );

      const element = checkbox("Nhớ thiết bị này");

      expect(element.checked).toBe(checked);
      expect(element.indeterminate).toBe(mixed);
    },
  );

  it("is mixed for as long as the app says so, and no longer", () => {
    const { rerender } = render(
      <Checkbox
        checked="indeterminate"
        label="Tất cả các chương"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );
    const element = checkbox("Tất cả các chương");

    expect(element).toBePartiallyChecked();

    rerender(
      <Checkbox
        checked
        label="Tất cả các chương"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    expect(element).not.toBePartiallyChecked();
    expect(element).toBeChecked();
  });

  it.each<[boolean | "indeterminate", boolean]>([
    [false, false],
    ["indeterminate", true],
  ])(
    "with checked %j, wears exactly the classes of its recipe on each part, and the app's own on the line",
    (given: boolean | "indeterminate", indeterminate: boolean) => {
      render(
        <Checkbox
          checked={given}
          className="w-full"
          description="Lần sau bạn không cần nhập mã."
          error="Hãy thử lại."
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );
      const input = checkbox("Nhớ thiết bị này");
      const label = screen.getByText("Nhớ thiết bị này");
      const box = input.nextElementSibling;

      expect({
        control: box?.className,
        errorText: screen.getByText("Hãy thử lại.").className,
        helperText: screen.getByText("Lần sau bạn không cần nhập mã.")
          .className,
        hiddenInput: input.className,
        indicator: box?.firstElementChild?.className,
        label: label.className,
        root: input.closest("label")?.className,
        text: label.parentElement?.className,
      }).toStrictEqual(
        checkboxRecipe({ classNames: { root: "w-full" }, indeterminate }),
      );
      expect(unnamedParts(checkboxRecipe({ indeterminate }))).toStrictEqual([]);
    },
  );

  it("with its label hidden, is still named by it, described by its words, and wears the classes of the recipe for it", () => {
    render(
      <Checkbox
        checked={false}
        className="ms-4"
        description="Lần sau bạn không cần nhập mã."
        label="Nhớ thiết bị này"
        labelHidden
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );
    const classNames = checkboxRecipe({
      classNames: { root: "ms-4" },
      labelHidden: true,
    });
    const element = checkbox("Nhớ thiết bị này");

    expect(element).toHaveAccessibleDescription(
      "Lần sau bạn không cần nhập mã.",
    );
    expect(element.closest("label")).toHaveAttribute("class", classNames.root);
    expect(screen.getByText("Nhớ thiết bị này")).toHaveAttribute(
      "class",
      classNames.label,
    );
  });

  it.each<[boolean | "indeterminate", string]>([
    [true, "m3.5 8.5 3 3 6-7"],
    ["indeterminate", "M4 8h8"],
  ])(
    "with checked %j, holds a mark that is a shape, hidden from a screen reader",
    (given: boolean | "indeterminate", drawn: string) => {
      render(
        <Checkbox
          checked={given}
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );

      const mark = checkbox("Nhớ thiết bị này").nextElementSibling;

      expect(mark?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
      expect(mark?.querySelector("path")).toHaveAttribute("d", drawn);
    },
  );

  it.each([
    ["the checkbox", (): HTMLElement => screen.getByRole("checkbox")],
    ["its label", (): HTMLElement => screen.getByText("Nhớ thiết bị này")],
    [
      "its description",
      (): HTMLElement => screen.getByText("Lần sau bạn không cần nhập mã."),
    ],
  ])(
    "is checked by a press on %s, and cleared by the next",
    async (_part: string, pressed: () => HTMLElement) => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      render(<Held onCheckedChange={onCheckedChange} />);
      const element = checkbox("Nhớ thiết bị này");

      await user.click(pressed());

      expect(onCheckedChange).toHaveBeenLastCalledWith(true);
      expect(element.checked).toBe(true);

      await user.click(pressed());

      expect(onCheckedChange).toHaveBeenLastCalledWith(false);
      expect(element.checked).toBe(false);
    },
  );

  it("is cleared by Space, then checked, and keeps the focus", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(<Held holds onCheckedChange={onCheckedChange} />);
    const element = checkbox("Nhớ thiết bị này");

    await user.tab();
    await user.keyboard(" ");

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(element.checked).toBe(false);

    await user.keyboard(" ");

    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    expect(element).toHaveFocus();
  });

  it("is not checked by Enter", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(<Held onCheckedChange={onCheckedChange} />);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(checkbox("Nhớ thiết bị này")).toHaveFocus();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("mixed, gives true at a press, and is then checked and no longer mixed", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(<Held holds="indeterminate" onCheckedChange={onCheckedChange} />);
    const element = checkbox("Nhớ thiết bị này");

    await user.click(element);

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(element).toBeChecked();
    expect(element).not.toBePartiallyChecked();
  });

  it("shows what the app holds: a press that the app does not take changes nothing, and a mixed one stays mixed", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    const { rerender } = render(
      <Checkbox
        checked={false}
        label="Nhớ thiết bị này"
        onCheckedChange={onCheckedChange}
      />,
    );
    const element = checkbox("Nhớ thiết bị này");

    await user.click(element);

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(element.checked).toBe(false);

    rerender(
      <Checkbox
        checked="indeterminate"
        label="Nhớ thiết bị này"
        onCheckedChange={onCheckedChange}
      />,
    );
    await user.click(element);

    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    expect(element.checked).toBe(false);
    expect(element).toBePartiallyChecked();
  });

  describe("in a form", () => {
    it("is sent under its name while it is checked, and not at all with no name", () => {
      render(
        <form aria-label="Đăng nhập">
          <Checkbox
            checked
            label="Nhớ thiết bị này"
            name="nho"
            onCheckedChange={vi.fn<OnCheckedChange>()}
          />
          <Checkbox
            checked={false}
            label="Nhận bản tin"
            name="ban-tin"
            onCheckedChange={vi.fn<OnCheckedChange>()}
          />
          <Checkbox
            checked="indeterminate"
            label="Tất cả các chương"
            name="tat-ca"
            onCheckedChange={vi.fn<OnCheckedChange>()}
          />
          <Checkbox
            checked
            label="Đồng ý"
            onCheckedChange={vi.fn<OnCheckedChange>()}
          />
        </form>,
      );

      const form = screen.getByRole<HTMLFormElement>("form");

      expect([...new FormData(form).entries()]).toStrictEqual([["nho", "on"]]);
    });

    it("required, has the browser's own attribute, which holds the form back while it is not checked", () => {
      render(
        <form aria-label="Đăng ký">
          <Held />
          <Checkbox
            checked={false}
            label="Tôi đồng ý với điều khoản"
            onCheckedChange={vi.fn<OnCheckedChange>()}
            required
          />
        </form>,
      );

      expect(checkbox("Tôi đồng ý với điều khoản")).toBeRequired();
      expect(checkbox("Tôi đồng ý với điều khoản")).toBeInvalid();
      expect(checkbox("Tôi đồng ý với điều khoản")).not.toHaveAttribute(
        "aria-invalid",
      );
      expect(checkbox("Nhớ thiết bị này")).not.toBeRequired();
      expect(screen.getByRole<HTMLFormElement>("form").checkValidity()).toBe(
        false,
      );
    });
  });

  describe("while busy", () => {
    it("reads as disabled, and keeps the focus it has", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      const { rerender } = render(
        <Checkbox checked label="Sao lưu" onCheckedChange={onCheckedChange} />,
      );
      await user.tab();
      const element = checkbox("Sao lưu");

      expect(element).toHaveFocus();

      rerender(
        <Checkbox
          busy
          checked
          label="Sao lưu"
          onCheckedChange={onCheckedChange}
        />,
      );

      expect(element).toHaveAttribute("aria-disabled", "true");
      expect(element).toBeEnabled();
      expect(element).toHaveFocus();
    });

    it.each<[boolean | "indeterminate", boolean, boolean]>([
      [true, true, false],
      [false, false, false],
      ["indeterminate", false, true],
    ])(
      "with checked %j, ignores a press and Space, and stays as the app holds it",
      async (
        given: boolean | "indeterminate",
        checked: boolean,
        mixed: boolean,
      ) => {
        expect.assertions(4);

        const user = setupUser();
        const onCheckedChange = vi.fn<OnCheckedChange>();
        render(
          <Checkbox
            busy
            checked={given}
            label="Sao lưu"
            onCheckedChange={onCheckedChange}
          />,
        );
        const element = checkbox("Sao lưu");

        await user.click(element);
        await user.click(screen.getByText("Sao lưu"));
        await user.keyboard(" ");

        expect(element).toHaveFocus();
        expect(onCheckedChange).not.toHaveBeenCalled();
        expect(element.checked).toBe(checked);
        expect(element.indeterminate).toBe(mixed);
      },
    );
  });

  describe("when disabled", () => {
    it("takes no press and no focus", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      render(
        <Checkbox
          checked={false}
          disabled
          label="Chia sẻ vị trí"
          onCheckedChange={onCheckedChange}
        />,
      );
      const element = checkbox("Chia sẻ vị trí");

      await user.click(screen.getByText("Chia sẻ vị trí"));
      await user.tab();

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(onCheckedChange).not.toHaveBeenCalled();
      expect(element.checked).toBe(false);
    });
  });

  describe("for the app's own use", () => {
    it("gives its ref the input, which is still told that a mixed checkbox is mixed", () => {
      const ref = createRef<HTMLInputElement>();
      const called = vi.fn<RefCallback<HTMLInputElement>>();
      render(
        <>
          <Checkbox
            checked="indeterminate"
            label="Tất cả các chương"
            onCheckedChange={vi.fn<OnCheckedChange>()}
            ref={ref}
          />
          <Checkbox
            checked={false}
            label="Chương một"
            onCheckedChange={vi.fn<OnCheckedChange>()}
            ref={called}
          />
        </>,
      );

      expect(ref.current).toBe(checkbox("Tất cả các chương"));
      expect(ref.current?.indeterminate).toBe(true);
      expect(called).toHaveBeenCalledExactlyOnceWith(checkbox("Chương một"));
    });

    it("puts its id on the input, which its line still names and takes the press for, and makes the ids of its words from it", async () => {
      expect.assertions(4);

      const user = setupUser();
      render(
        <Checkbox
          checked={false}
          description="Lần sau bạn không cần nhập mã."
          error="Hãy thử lại."
          id="nho"
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );
      const element = checkbox("Nhớ thiết bị này");

      expect(element).toHaveAttribute("id", "nho");
      expect([
        element.getAttribute("aria-labelledby"),
        element.getAttribute("aria-describedby"),
      ]).toStrictEqual(["nho-label", "nho-description nho-error"]);
      expect(element).toHaveAccessibleDescription(
        "Lần sau bạn không cần nhập mã. Hãy thử lại.",
      );

      await user.click(screen.getByText("Nhớ thiết bị này"));

      expect(element).toHaveFocus();
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(
        <Checkbox
          checked={false}
          data-part="của-app"
          data-testid="nho"
          label="Nhớ thiết bị này"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );
      const root = screen.getByTestId("nho");

      expect(root.tagName).toBe("LABEL");
      expect(root).toHaveAttribute("data-part", "root");
      expect(checkbox("Nhớ thiết bị này")).not.toHaveAttribute("data-testid");
    });
  });
});
