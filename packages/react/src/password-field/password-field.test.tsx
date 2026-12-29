import { PasswordField, passwordFieldRecipe } from "./password-field.entry.ts";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnVisibleChange = (visible: boolean) => void;

/** A password field that holds its own value and whether it is shown. */
function field(
  given: Partial<{
    readonly className: string;
    readonly disabled: boolean;
    readonly error: ReactNode;
    readonly labelHidden: boolean;
  }> = {},
): ReactNode {
  return (
    <PasswordField
      className={given.className}
      defaultValue="Ễnh ương 42"
      description="Ít nhất 12 ký tự."
      disabled={given.disabled}
      error={given.error}
      hideLabel="Ẩn mật khẩu"
      label="Mật khẩu"
      labelHidden={given.labelHidden}
      name="secret"
      showLabel="Hiện mật khẩu"
    />
  );
}

/** A password field whose app holds whether it is shown, from the start. */
function HeldByApp(props: {
  readonly onVisibleChange: OnVisibleChange;
}): ReactNode {
  const [visible, setVisible] = useState(true);
  return (
    <PasswordField
      hideLabel="Ẩn"
      label="Mật khẩu"
      onVisibleChange={(next: boolean) => {
        setVisible(next);
        props.onVisibleChange(next);
      }}
      showLabel="Hiện"
      visible={visible}
    />
  );
}

/** The input, which has no role while it hides what it holds. */
function input(): HTMLElement {
  return screen.getByLabelText("Mật khẩu");
}

describe(PasswordField, () => {
  it("hides what it holds, named by its label and described by its words", () => {
    render(field({ error: "Mật khẩu quá ngắn." }));

    expect(input()).toHaveAttribute("type", "password");
    expect(input()).toHaveValue("Ễnh ương 42");
    expect(input()).toHaveAccessibleName("Mật khẩu");
    expect(input()).toHaveAccessibleDescription(
      "Ít nhất 12 ký tự. Mật khẩu quá ngắn.",
    );
    expect(input()).toBeInvalid();
  });

  it("shows it by its button and hides it again, which each time is named for what it does next", async () => {
    expect.assertions(5);

    const user = setupUser();
    render(field());

    await user.click(screen.getByRole("button", { name: "Hiện mật khẩu" }));

    expect(input()).toHaveAttribute("type", "text");
    expect(input()).toHaveValue("Ễnh ương 42");
    expect(
      screen.queryByRole("button", { name: "Hiện mật khẩu" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ẩn mật khẩu" }));

    expect(input()).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Hiện mật khẩu" })).toHaveFocus();
  });

  it("has a button that says what it controls, and that is not said to be pressed as well", () => {
    render(field());

    const button = screen.getByRole("button", { name: "Hiện mật khẩu" });

    expect(button).toHaveAttribute("aria-controls", input().id);
    expect(button).not.toHaveAttribute("aria-pressed");
  });

  it("does not send its form by its button", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onSubmit = vi.fn<() => void>();
    render(<form onSubmit={onSubmit}>{field()}</form>);

    await user.click(screen.getByRole("button", { name: "Hiện mật khẩu" }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("is kept from being corrected, capitalized and checked for spelling, for when it is shown", () => {
    render(field());

    expect(input()).toHaveAttribute("autocapitalize", "none");
    expect(input()).toHaveAttribute("autocorrect", "off");
    expect(input()).toHaveAttribute("spellcheck", "false");
  });

  it("tells an app that holds `visible` what the user asks for, and shows what the app says", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onVisibleChange = vi.fn<OnVisibleChange>();
    render(<HeldByApp onVisibleChange={onVisibleChange} />);

    expect(input()).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Ẩn" }));

    expect(onVisibleChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(input()).toHaveAttribute("type", "password");
  });

  it("stays as its app says when the app does not take the change", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(
      <PasswordField
        hideLabel="Ẩn"
        label="Mật khẩu"
        onVisibleChange={vi.fn<OnVisibleChange>()}
        showLabel="Hiện"
        visible={false}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Hiện" }));

    expect(input()).toHaveAttribute("type", "password");
  });

  it("is disabled whole, its button too", () => {
    render(field({ disabled: true }));

    expect(input()).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Hiện mật khẩu" }),
    ).toBeDisabled();
  });

  it("takes what a text field takes: a ref, an id, an attribute of the app's own and a change", async () => {
    expect.assertions(4);

    const user = setupUser();
    const ref = createRef<HTMLInputElement>();
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <PasswordField
        autoComplete="new-password"
        data-testid="khoa"
        hideLabel="Ẩn"
        id="khoa"
        label="Mật khẩu"
        onValueChange={onValueChange}
        ref={ref}
        showLabel="Hiện"
      />,
    );

    await user.type(input(), "Ỹ");

    expect(ref.current).toBe(screen.getByTestId("khoa"));
    expect(input()).toHaveAttribute("id", "khoa");
    expect(input()).toHaveAttribute("autocomplete", "new-password");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("Ỹ");
  });

  it("names each part on the page, and wears the app's classes on the field", () => {
    const { container } = render(
      field({ className: "max-w-80", error: "Quá ngắn." }),
    );

    expect(unnamedParts(passwordFieldRecipe())).toStrictEqual([]);
    expect(container.firstElementChild?.className).toBe(
      passwordFieldRecipe({ classNames: { root: "max-w-80" } }).root,
    );
  });

  it("with its label hidden is still named by it", () => {
    render(field({ labelHidden: true }));

    expect(input()).toHaveAccessibleName("Mật khẩu");
    expect(screen.getByText("Mật khẩu").className).toBe(
      passwordFieldRecipe({ labelHidden: true }).label,
    );
  });

  it("is described by what the app names elsewhere, after its own description and error", () => {
    render(
      <>
        <p id="ngoài">Đoạn ở ngoài.</p>
        <PasswordField
          aria-describedby="ngoài"
          description="Mô tả."
          error="Lỗi."
          hideLabel="Ẩn"
          label="Mật khẩu"
          showLabel="Hiện"
        />
        <PasswordField
          aria-describedby="ngoài"
          hideLabel="Ẩn"
          label="Ô khác"
          showLabel="Hiện"
        />
      </>,
    );

    expect(screen.getByLabelText("Mật khẩu")).toHaveAccessibleDescription(
      "Mô tả. Lỗi. Đoạn ở ngoài.",
    );
    expect(screen.getByLabelText("Ô khác")).toHaveAccessibleDescription(
      "Đoạn ở ngoài.",
    );
  });
});
