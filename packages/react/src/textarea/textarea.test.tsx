import type { ReactNode, RefCallback, SyntheticEvent } from "react";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { Textarea, textareaRecipe } from "./textarea.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: string) => void;

/** A listener as react-hook-form types the two that `register` gives. */
type Listener = (event: {
  readonly target: unknown;
  readonly type?: unknown;
}) => Promise<void>;

/** A text area that an app holds: it shows what a person writes, and tells `onValueChange` each time. */
function Held(props: {
  readonly className?: string;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly name?: string;
  readonly onChange?: (event: SyntheticEvent<HTMLTextAreaElement>) => void;
  readonly onValueChange?: OnValueChange;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "");
  return (
    <Textarea
      className={props.className}
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      labelHidden={props.labelHidden}
      name={props.name}
      onChange={props.onChange}
      onValueChange={(next: string) => {
        setValue(next);
        props.onValueChange?.(next);
      }}
      value={value}
    />
  );
}

describe(Textarea, () => {
  it("is a text area of three rows named by its label alone, which holds what the app says", () => {
    render(
      <Textarea
        label="Ghi chú"
        onValueChange={vi.fn<OnValueChange>()}
        value={"Dòng một.\nDòng hai."}
      />,
    );

    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    expect(element.tagName).toBe("TEXTAREA");
    expect(element).toHaveValue("Dòng một.\nDòng hai.");
    expect(element).toHaveAttribute("rows", "3");
    expect(element).toBeEnabled();
  });

  it("shows as many rows as the app says", () => {
    render(
      <Textarea
        label="Ghi chú"
        onValueChange={vi.fn<OnValueChange>()}
        rows={8}
        value=""
      />,
    );

    expect(screen.getByRole("textbox", { name: "Ghi chú" })).toHaveAttribute(
      "rows",
      "8",
    );
  });

  it("with no description and no error is not invalid, and nothing describes it", () => {
    render(
      <Textarea
        label="Ghi chú"
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    expect(element).not.toHaveAttribute("aria-invalid");
    expect(element).not.toHaveAttribute("aria-describedby");
    expect(element).toHaveAccessibleDescription("");
  });

  it("with an error is invalid, and is described by its description, then its error", () => {
    render(
      <Textarea
        description="Tối đa 280 ký tự."
        error="Lời nhắn dài hơn 280 ký tự."
        label="Lời nhắn"
        onValueChange={vi.fn<OnValueChange>()}
        value="Chào Lan"
      />,
    );

    const element = screen.getByRole("textbox", { name: "Lời nhắn" });

    expect(element).toHaveAttribute("aria-invalid", "true");
    expect(element).toHaveAccessibleDescription(
      "Tối đa 280 ký tự. Lời nhắn dài hơn 280 ký tự.",
    );
    expect(screen.getByText("Lời nhắn dài hơn 280 ký tự.")).toBeVisible();
  });

  it("with a description and no error is described by its description alone", () => {
    render(
      <Textarea
        description="Tối đa 280 ký tự."
        label="Lời nhắn"
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Lời nhắn" });

    expect(element).toHaveAccessibleDescription("Tối đa 280 ký tự.");
    expect(element).not.toHaveAttribute("aria-invalid");
  });

  it.each<[string, ReactNode]>([
    ["undefined", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its error is not invalid, and draws no error",
    (_name: string, error: ReactNode) => {
      const { container } = render(
        <Textarea
          error={error}
          label="Ghi chú"
          onValueChange={vi.fn<OnValueChange>()}
          value=""
        />,
      );

      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      expect(element).not.toHaveAttribute("aria-invalid");
      expect(element).not.toHaveAttribute("aria-describedby");
      expect(container.querySelectorAll("[id$='-error']")).toHaveLength(0);
    },
  );

  it("tells the app what it holds after each key, Vietnamese letters and a new line among them", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held label="Ghi chú" onValueChange={onValueChange} />);
    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    await user.type(element, "Đỗ{Enter}Ự");

    expect(onValueChange.mock.calls).toStrictEqual([
      ["Đ"],
      ["Đỗ"],
      ["Đỗ\n"],
      ["Đỗ\nỰ"],
    ]);
    expect(element).toHaveValue("Đỗ\nỰ");
  });

  it("shows what the app holds, and not what was typed, when the app does not take it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Textarea label="Mã" onValueChange={onValueChange} value="A" />);
    const element = screen.getByRole("textbox", { name: "Mã" });

    await user.type(element, "b");

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("Ab");
    expect(element).toHaveValue("A");
  });

  it("takes the focus when its label is pressed", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held label="Ghi chú" />);

    await user.click(screen.getByText("Ghi chú"));

    expect(screen.getByRole("textbox", { name: "Ghi chú" })).toHaveFocus();
  });

  it("wears exactly the classes of its recipe on each part, with the app's on the whole", () => {
    const { container } = render(
      <Held
        className="max-w-80"
        description="Tối đa 280 ký tự."
        error="Lời nhắn quá dài."
        label="Lời nhắn"
      />,
    );
    const element = screen.getByRole("textbox", { name: "Lời nhắn" });

    expect({
      helperText: screen.getByText("Tối đa 280 ký tự.").className,
      errorText: screen.getByText("Lời nhắn quá dài.").className,
      label: screen.getByText("Lời nhắn").className,
      root: container.firstElementChild?.className,
      text: element.previousElementSibling?.className,
      textarea: element.className,
    }).toStrictEqual({
      ...textareaRecipe({ classNames: { root: "max-w-80" } }),
    });

    expect(unnamedParts(textareaRecipe())).toStrictEqual([]);
  });

  it("with its label hidden is still named by it, and wears the classes of a hidden label", () => {
    render(
      <Held description="Tối đa 280 ký tự." label="Bình luận" labelHidden />,
    );
    const element = screen.getByRole("textbox", { name: "Bình luận" });
    const hidden = textareaRecipe({ labelHidden: true });

    expect(screen.getByText("Bình luận").tagName).toBe("LABEL");
    expect(screen.getByText("Bình luận").className).toBe(hidden.label);
    expect(element.previousElementSibling?.className).toBe(hidden.text);
    expect(element).toHaveAccessibleDescription("Tối đa 280 ký tự.");
  });

  it("passes on what a text area takes", () => {
    render(
      <Textarea
        label="Ghi chú"
        maxLength={280}
        name="note"
        onValueChange={vi.fn<OnValueChange>()}
        placeholder="Phần đầu hơi nhỏ tiếng."
        readOnly
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    expect(element).toHaveAttribute("maxlength", "280");
    expect(element).toHaveAttribute("name", "note");
    expect(element).toHaveAttribute("placeholder", "Phần đầu hơi nhỏ tiếng.");
    expect(element).toHaveAttribute("readonly");
  });

  it("tells the app's own listener of a key, for a shortcut of the app", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onKeyDown = vi.fn<() => void>();
    render(
      <Textarea
        label="Ghi chú"
        onKeyDown={onKeyDown}
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    await user.type(screen.getByRole("textbox", { name: "Ghi chú" }), "a");

    expect(onKeyDown).toHaveBeenCalledOnce();
  });

  it("gives its text area to a ref", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <Textarea
        label="Ghi chú"
        onValueChange={vi.fn<OnValueChange>()}
        ref={ref}
        value=""
      />,
    );

    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Ghi chú" }));
  });

  it("starts a new line by Enter, and does not send its form", async () => {
    expect.assertions(2);

    const user = setupUser();
    const sent = vi.fn<() => void>();
    render(
      <form
        onSubmit={(event: SyntheticEvent<HTMLFormElement>) => {
          event.preventDefault();
          sent();
        }}
      >
        <Held label="Ghi chú" name="note" />
      </form>,
    );
    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    await user.type(element, "một{Enter}hai");

    expect(sent).not.toHaveBeenCalled();
    expect(element).toHaveValue("một\nhai");
  });

  describe("that holds its own value", () => {
    it("starts with its default value, shows what is written with no app to hold it, and tells the app if it asks", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <Textarea
          defaultValue="Dòng một."
          label="Ghi chú"
          onValueChange={onValueChange}
        />,
      );
      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      expect(element).toHaveValue("Dòng một.");

      await user.type(element, "{Enter}Đỗ");

      expect(element).toHaveValue("Dòng một.\nĐỗ");
      expect(onValueChange).toHaveBeenLastCalledWith("Dòng một.\nĐỗ");
    });

    it("needs no value and no handler: its form reads what was written by its name, and a reset puts its default value back", async () => {
      expect.assertions(3);

      const user = setupUser();
      const sent = vi.fn<(value: unknown) => void>();
      render(
        <form
          onSubmit={(event: SyntheticEvent<HTMLFormElement>) => {
            event.preventDefault();
            sent(new FormData(event.currentTarget).get("note"));
          }}
        >
          <Textarea defaultValue="Ghi" label="Ghi chú" name="note" />
          <button type="submit">Gửi</button>
          <button type="reset">Đặt lại</button>
        </form>,
      );
      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      await user.type(element, " chú");
      await user.click(screen.getByRole("button", { name: "Gửi" }));

      expect(sent).toHaveBeenCalledExactlyOnceWith("Ghi chú");
      expect(element).toHaveValue("Ghi chú");

      await user.click(screen.getByRole("button", { name: "Đặt lại" }));

      expect(element).toHaveValue("Ghi");
    });

    it("takes what register of react-hook-form gives: a ref, a name, and the text area's own events", async () => {
      expect.assertions(5);

      const user = setupUser();
      const registered = {
        name: "note",
        onBlur: vi.fn<Listener>(async () => {
          await Promise.resolve();
        }),
        onChange: vi.fn<Listener>(async () => {
          await Promise.resolve();
        }),
        ref: vi.fn<RefCallback<HTMLTextAreaElement>>(),
      };
      // An app spreads them: `<Textarea label="…" {...register("note")} />`.
      render(createElement(Textarea, { label: "Ghi chú", ...registered }));
      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      await user.type(element, "a");
      await user.tab();

      expect(registered.ref).toHaveBeenCalledExactlyOnceWith(element);
      expect(element).toHaveAttribute("name", "note");
      expect(registered.onChange).toHaveBeenCalledOnce();
      expect(registered.onChange.mock.calls[0]?.[0].target).toBe(element);
      expect(registered.onBlur).toHaveBeenCalledOnce();
    });
  });

  it("hands a change to the text area's own onChange first, then to onValueChange", async () => {
    expect.assertions(2);

    const user = setupUser();
    const told: string[] = [];
    render(
      <Held
        label="Ghi chú"
        onChange={(event: SyntheticEvent<HTMLTextAreaElement>) => {
          told.push(`onChange ${event.currentTarget.value}`);
        }}
        onValueChange={(value: string) => {
          told.push(`onValueChange ${value}`);
        }}
      />,
    );

    await user.type(screen.getByRole("textbox", { name: "Ghi chú" }), "Ễ");

    expect(told).toStrictEqual(["onChange Ễ", "onValueChange Ễ"]);
    expect(screen.getByRole("textbox", { name: "Ghi chú" })).toHaveValue("Ễ");
  });

  it("shows a value that the app holds and never changes, with no handler", () => {
    render(<Textarea label="Ghi chú" readOnly value="Đã khóa." />);

    expect(screen.getByRole("textbox", { name: "Ghi chú" })).toHaveValue(
      "Đã khóa.",
    );
  });

  describe("with an id of the app's own", () => {
    it("wears it on its text area, which its label still points at and its words still describe", async () => {
      expect.assertions(5);

      const user = setupUser();
      render(
        <Textarea
          description="Chỉ bạn thấy ghi chú này."
          error="Ghi chú dài quá 200 ký tự."
          id="ghi-chu"
          label="Ghi chú"
        />,
      );
      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      expect(element).toHaveAttribute("id", "ghi-chu");
      expect(element).toHaveAttribute(
        "aria-describedby",
        "ghi-chu-description ghi-chu-error",
      );
      expect(element).toHaveAccessibleDescription(
        "Chỉ bạn thấy ghi chú này. Ghi chú dài quá 200 ký tự.",
      );
      expect(screen.getByText("Ghi chú")).toHaveAttribute("for", "ghi-chu");

      await user.click(screen.getByText("Ghi chú"));

      expect(element).toHaveFocus();
    });
  });

  it("is described by what the app names elsewhere, after its own description and error", () => {
    render(
      <>
        <p id="ngoài">Đoạn ở ngoài.</p>
        <Textarea
          aria-describedby="ngoài"
          description="Mô tả."
          error="Lỗi."
          label="Ghi chú"
        />
        <Textarea aria-describedby="ngoài" label="Ô khác" />
      </>,
    );

    expect(screen.getByLabelText("Ghi chú")).toHaveAccessibleDescription(
      "Mô tả. Lỗi. Đoạn ở ngoài.",
    );
    expect(screen.getByLabelText("Ô khác")).toHaveAccessibleDescription(
      "Đoạn ở ngoài.",
    );
  });

  it("puts an attribute of the app's own on its text area, where none takes the place of the part's name", () => {
    render(
      <Textarea data-part="của-app" data-testid="ghi-chu" label="Ghi chú" />,
    );
    const element = screen.getByRole("textbox", { name: "Ghi chú" });

    expect(element).toHaveAttribute("data-testid", "ghi-chu");
    expect(element).toHaveAttribute("data-part", "textarea");
  });

  it("does not compile with a name that is no label", () => {
    const named = [
      // @ts-expect-error The label names a text area, hidden or not.
      <Textarea aria-label="Ghi chú" key="label" label="Ghi chú" />,
      // @ts-expect-error The label names a text area, hidden or not.
      <Textarea aria-labelledby="tieu-de" key="by" label="Ghi chú" />,
    ];

    expect(named).toHaveLength(2);
  });

  describe("when disabled", () => {
    it("takes no focus and no typing", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <Held
          disabled
          holds="đã khóa"
          label="Ghi chú"
          onValueChange={onValueChange}
        />,
      );
      const element = screen.getByRole("textbox", { name: "Ghi chú" });

      await user.tab();
      await user.type(element, "a");

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(element).toHaveValue("đã khóa");
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });
});
