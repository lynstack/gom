import type { ReactNode, RefCallback, SyntheticEvent } from "react";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { setupUser } from "@gom/vitest-config/user";

import { TextField, textFieldRecipe } from "./text-field.entry.ts";
import type { TextFieldType } from "./text-field.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: string) => void;

/** A listener as react-hook-form types the two that `register` gives. */
type Listener = (event: {
  readonly target: unknown;
  readonly type?: unknown;
}) => Promise<void>;

/** A text field that an app holds: it shows what a person types, and tells `onValueChange` each time. */
function Held(props: {
  readonly className?: string;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly name?: string;
  readonly onChange?: (event: SyntheticEvent<HTMLInputElement>) => void;
  readonly onValueChange?: OnValueChange;
  readonly type?: TextFieldType;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "");
  return (
    <TextField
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
      type={props.type}
      value={value}
    />
  );
}

describe(TextField, () => {
  it("is a text field named by its label alone, which holds what the app says", () => {
    render(
      <TextField
        label="Tên tệp"
        onValueChange={vi.fn<OnValueChange>()}
        value="ghi-chú.txt"
      />,
    );

    const element = screen.getByRole("textbox", { name: "Tên tệp" });

    expect(element).toHaveValue("ghi-chú.txt");
    expect(element).toHaveAttribute("type", "text");
    expect(element).toBeEnabled();
  });

  it("with no description and no error is not invalid, and nothing describes it", () => {
    render(
      <TextField
        label="Tên tệp"
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Tên tệp" });

    expect(element).toBeValid();
    expect(element).not.toHaveAttribute("aria-invalid");
    expect(element).not.toHaveAttribute("aria-describedby");
    expect(element).toHaveAccessibleDescription("");
  });

  it("is described by its description", () => {
    render(
      <TextField
        description="Tên này hiện trong danh sách."
        label="Tên giọng đọc"
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Tên giọng đọc" });

    expect(element).toHaveAccessibleDescription(
      "Tên này hiện trong danh sách.",
    );
    expect(element).not.toHaveAttribute("aria-invalid");
  });

  it("with an error is invalid, and is described by its description, then its error", () => {
    render(
      <TextField
        description="Chúng tôi gửi đường dẫn đến địa chỉ này."
        error="Địa chỉ thư điện tử chưa đúng."
        label="Thư điện tử"
        onValueChange={vi.fn<OnValueChange>()}
        value="tam@vidu"
      />,
    );

    const element = screen.getByRole("textbox", { name: "Thư điện tử" });

    expect(element).toHaveAttribute("aria-invalid", "true");
    expect(element).toHaveAccessibleDescription(
      "Chúng tôi gửi đường dẫn đến địa chỉ này. Địa chỉ thư điện tử chưa đúng.",
    );
    expect(screen.getByText("Địa chỉ thư điện tử chưa đúng.")).toBeVisible();
  });

  it("with an error and no description is described by its error alone", () => {
    render(
      <TextField
        error="Hãy nhập tên tệp."
        label="Tên tệp"
        onValueChange={vi.fn<OnValueChange>()}
        value=""
      />,
    );

    expect(
      screen.getByRole("textbox", { name: "Tên tệp" }),
    ).toHaveAccessibleDescription("Hãy nhập tên tệp.");
  });

  it.each<[string, ReactNode]>([
    ["undefined", undefined],
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its error is not invalid, and draws no error",
    (_name: string, error: ReactNode) => {
      const { container } = render(
        <TextField
          error={error}
          label="Tên tệp"
          onValueChange={vi.fn<OnValueChange>()}
          value=""
        />,
      );

      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      expect(element).not.toHaveAttribute("aria-invalid");
      expect(element).not.toHaveAttribute("aria-describedby");
      expect(container.querySelectorAll("[id$='-error']")).toHaveLength(0);
    },
  );

  it("tells the app what it holds after each key, Vietnamese letters among them", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<Held label="Họ và tên" onValueChange={onValueChange} />);
    const element = screen.getByRole("textbox", { name: "Họ và tên" });

    await user.type(element, "Đỗ Ự");

    expect(onValueChange.mock.calls).toStrictEqual([
      ["Đ"],
      ["Đỗ"],
      ["Đỗ "],
      ["Đỗ Ự"],
    ]);
    expect(element).toHaveValue("Đỗ Ự");
  });

  it("shows what the app holds, and not what was typed, when the app does not take it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    render(<TextField label="Mã" onValueChange={onValueChange} value="A" />);
    const element = screen.getByRole("textbox", { name: "Mã" });

    await user.type(element, "b");

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("Ab");
    expect(element).toHaveValue("A");
  });

  it("takes the focus when its label is pressed", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held label="Tên tệp" />);

    await user.click(screen.getByText("Tên tệp"));

    expect(screen.getByRole("textbox", { name: "Tên tệp" })).toHaveFocus();
  });

  it("names each of two text fields by its own label", () => {
    render(
      <>
        <Held error="Thiếu cách viết." label="Cách viết" />
        <Held error="Thiếu cách đọc." label="Cách đọc" />
      </>,
    );

    expect(
      screen.getByRole("textbox", { name: "Cách viết" }),
    ).toHaveAccessibleDescription("Thiếu cách viết.");
    expect(
      screen.getByRole("textbox", { name: "Cách đọc" }),
    ).toHaveAccessibleDescription("Thiếu cách đọc.");
  });

  it("wears exactly the classes of its recipe on each part, with the app's on the field", () => {
    const { container } = render(
      <Held
        className="max-w-80"
        description="Ít nhất 12 ký tự."
        error="Mật khẩu quá ngắn."
        label="Tên đăng nhập"
      />,
    );
    const element = screen.getByRole("textbox", { name: "Tên đăng nhập" });

    expect(textFieldRecipe({ classNames: { root: "max-w-80" } })).toStrictEqual(
      expect.objectContaining({
        helperText: screen.getByText("Ít nhất 12 ký tự.").className,
        errorText: screen.getByText("Mật khẩu quá ngắn.").className,
        input: element.className,
        label: screen.getByText("Tên đăng nhập").className,
        root: container.firstElementChild?.className,
        text: element.previousElementSibling?.className,
      }),
    );
  });

  it("carries each part by its name, and those of a box only where something stands beside its input", () => {
    const { rerender } = render(
      <TextField description="Không dấu." error="Đã có." label="Tên" />,
    );

    expect(unnamedParts(textFieldRecipe())).toStrictEqual([
      "control",
      "icon",
      "prefix",
      "suffix",
      "actions",
    ]);

    rerender(
      <TextField
        actions={<button type="button">Sao chép</button>}
        description="Không dấu."
        error="Đã có."
        icon={<svg />}
        label="Tên"
        prefix="@"
        suffix=".vidu.vn"
      />,
    );

    expect(unnamedParts(textFieldRecipe({ affixed: true }))).toStrictEqual([]);
  });

  it("with its label hidden is still named by it, and wears the classes of a hidden label", () => {
    render(
      <Held
        description="Tên này hiện trong danh sách."
        label="Tìm kiếm"
        labelHidden
      />,
    );
    const element = screen.getByRole("textbox", { name: "Tìm kiếm" });
    const hidden = textFieldRecipe({ labelHidden: true });

    expect(screen.getByText("Tìm kiếm").tagName).toBe("LABEL");
    expect(screen.getByText("Tìm kiếm").className).toBe(hidden.label);
    expect(element.previousElementSibling?.className).toBe(hidden.text);
    expect(element).toHaveAccessibleDescription(
      "Tên này hiện trong danh sách.",
    );
  });

  it("with its label hidden still takes the focus by a press where the label is read", async () => {
    expect.assertions(1);

    const user = setupUser();
    render(<Held label="Tìm kiếm" labelHidden />);

    await user.click(screen.getByText("Tìm kiếm"));

    expect(screen.getByRole("textbox", { name: "Tìm kiếm" })).toHaveFocus();
  });

  it.each<[TextFieldType]>([
    ["text"],
    ["email"],
    ["search"],
    ["tel"],
    ["url"],
    ["number"],
    ["date"],
    ["time"],
  ])("of type %s is an input of that type", (type: TextFieldType) => {
    render(<Held label="Ô nhập" type={type} />);

    expect(screen.getByLabelText("Ô nhập")).toHaveAttribute("type", type);
  });

  it("passes on what an input takes", () => {
    render(
      <TextField
        autoComplete="off"
        inputMode="numeric"
        label="Mã xác nhận"
        maxLength={6}
        name="code"
        onValueChange={vi.fn<OnValueChange>()}
        placeholder="123456"
        value=""
      />,
    );

    const element = screen.getByRole("textbox", { name: "Mã xác nhận" });

    expect(element).toHaveAttribute("autocomplete", "off");
    expect(element).toHaveAttribute("inputmode", "numeric");
    expect(element).toHaveAttribute("maxlength", "6");
    expect(element).toHaveAttribute("name", "code");
    expect(element).toHaveAttribute("placeholder", "123456");
  });

  it("gives its input to a ref", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <TextField
        label="Tên tệp"
        onValueChange={vi.fn<OnValueChange>()}
        ref={ref}
        value=""
      />,
    );

    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Tên tệp" }));
  });

  it("submits its form by Enter, with its value under its name", async () => {
    expect.assertions(1);

    const user = setupUser();
    const sent = vi.fn<(value: unknown) => void>();
    render(
      <form
        onSubmit={(event: SyntheticEvent<HTMLFormElement>) => {
          event.preventDefault();
          sent(new FormData(event.currentTarget).get("file"));
        }}
      >
        <Held label="Tên tệp" name="file" />
      </form>,
    );

    await user.type(
      screen.getByRole("textbox", { name: "Tên tệp" }),
      "ghi-chú{Enter}",
    );

    expect(sent).toHaveBeenCalledExactlyOnceWith("ghi-chú");
  });

  describe("that holds its own value", () => {
    it("starts with its default value, shows what is typed with no app to hold it, and tells the app if it asks", async () => {
      expect.assertions(3);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <TextField
          defaultValue="ghi"
          label="Tên tệp"
          onValueChange={onValueChange}
        />,
      );
      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      expect(element).toHaveValue("ghi");

      await user.type(element, "-chú");

      expect(element).toHaveValue("ghi-chú");
      expect(onValueChange).toHaveBeenLastCalledWith("ghi-chú");
    });

    it("needs no value and no handler: its form reads what was typed by its name", async () => {
      expect.assertions(1);

      const user = setupUser();
      const sent = vi.fn<(value: unknown) => void>();
      render(
        <form
          onSubmit={(event: SyntheticEvent<HTMLFormElement>) => {
            event.preventDefault();
            sent(new FormData(event.currentTarget).get("file"));
          }}
        >
          <TextField label="Tên tệp" name="file" />
        </form>,
      );

      await user.type(
        screen.getByRole("textbox", { name: "Tên tệp" }),
        "Đỗ Ngữ{Enter}",
      );

      expect(sent).toHaveBeenCalledExactlyOnceWith("Đỗ Ngữ");
    });

    it("goes back to its default value when its form is reset", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(
        <form>
          <TextField defaultValue="ghi-chú" label="Tên tệp" name="file" />
          <button type="reset">Đặt lại</button>
        </form>,
      );
      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      await user.type(element, ".txt");

      expect(element).toHaveValue("ghi-chú.txt");

      await user.click(screen.getByRole("button", { name: "Đặt lại" }));

      expect(element).toHaveValue("ghi-chú");
    });

    it("takes what register of react-hook-form gives: a ref, a name, and the input's own events", async () => {
      expect.assertions(5);

      const user = setupUser();
      const registered = {
        name: "file",
        onBlur: vi.fn<Listener>(async () => {
          await Promise.resolve();
        }),
        onChange: vi.fn<Listener>(async () => {
          await Promise.resolve();
        }),
        ref: vi.fn<RefCallback<HTMLInputElement>>(),
      };
      // An app spreads them: `<TextField label="…" {...register("file")} />`.
      render(createElement(TextField, { label: "Tên tệp", ...registered }));
      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      await user.type(element, "a");
      await user.tab();

      expect(registered.ref).toHaveBeenCalledExactlyOnceWith(element);
      expect(element).toHaveAttribute("name", "file");
      expect(registered.onChange).toHaveBeenCalledOnce();
      expect(registered.onChange.mock.calls[0]?.[0].target).toBe(element);
      expect(registered.onBlur).toHaveBeenCalledOnce();
    });
  });

  it("hands a change to the input's own onChange first, then to onValueChange", async () => {
    expect.assertions(2);

    const user = setupUser();
    const told: string[] = [];
    render(
      <Held
        label="Mã"
        onChange={(event: SyntheticEvent<HTMLInputElement>) => {
          told.push(`onChange ${event.currentTarget.value}`);
        }}
        onValueChange={(value: string) => {
          told.push(`onValueChange ${value}`);
        }}
      />,
    );

    await user.type(screen.getByRole("textbox", { name: "Mã" }), "7");

    expect(told).toStrictEqual(["onChange 7", "onValueChange 7"]);
    expect(screen.getByRole("textbox", { name: "Mã" })).toHaveValue("7");
  });

  it("shows a value that the app holds and never changes, with no handler", () => {
    render(<TextField label="Mã" readOnly value="A-17" />);

    expect(screen.getByRole("textbox", { name: "Mã" })).toHaveValue("A-17");
  });

  describe("with an id of the app's own", () => {
    it("wears it on its input, which its label still points at and its words still describe", async () => {
      expect.assertions(5);

      const user = setupUser();
      render(
        <TextField
          description="Tên này hiện trong danh sách."
          error="Hãy nhập tên tệp."
          id="ten-tep"
          label="Tên tệp"
        />,
      );
      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      expect(element).toHaveAttribute("id", "ten-tep");
      expect(element).toHaveAttribute(
        "aria-describedby",
        "ten-tep-description ten-tep-error",
      );
      expect(element).toHaveAccessibleDescription(
        "Tên này hiện trong danh sách. Hãy nhập tên tệp.",
      );
      expect(screen.getByText("Tên tệp")).toHaveAttribute("for", "ten-tep");

      await user.click(screen.getByText("Tên tệp"));

      expect(element).toHaveFocus();
    });
  });

  it("is described by what the app names elsewhere, after its own description and error", () => {
    render(
      <>
        <p id="ngoài">Đoạn ở ngoài.</p>
        <TextField
          aria-describedby="ngoài"
          description="Mô tả."
          error="Lỗi."
          label="Tên tệp"
        />
        <TextField aria-describedby="ngoài" label="Ô khác" />
      </>,
    );

    expect(screen.getByLabelText("Tên tệp")).toHaveAccessibleDescription(
      "Mô tả. Lỗi. Đoạn ở ngoài.",
    );
    expect(screen.getByLabelText("Ô khác")).toHaveAccessibleDescription(
      "Đoạn ở ngoài.",
    );
  });

  it("puts an attribute of the app's own on its input, where none takes the place of the part's name", () => {
    render(
      <TextField data-part="của-app" data-testid="ten-tep" label="Tên tệp" />,
    );
    const element = screen.getByRole("textbox", { name: "Tên tệp" });

    expect(element).toHaveAttribute("data-testid", "ten-tep");
    expect(element).toHaveAttribute("data-part", "input");
  });

  it("does not compile with a name that is no label", () => {
    const named = [
      // @ts-expect-error The label names a text field, hidden or not.
      <TextField aria-label="Tìm kiếm" key="label" label="Tìm kiếm" />,
      // @ts-expect-error The label names a text field, hidden or not.
      <TextField aria-labelledby="tieu-de" key="by" label="Tìm kiếm" />,
    ];

    expect(named).toHaveLength(2);
  });

  describe("when disabled", () => {
    it("says so on its column too, for the words that are dimmed with it", () => {
      const { container, rerender } = render(
        <TextField disabled label="Địa chỉ" prefix="https://" />,
      );

      expect(container.firstElementChild).toHaveAttribute(
        "aria-disabled",
        "true",
      );

      rerender(<TextField label="Địa chỉ" prefix="https://" />);

      expect(container.firstElementChild).not.toHaveAttribute("aria-disabled");
    });

    it("takes no focus and no typing", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <Held
          disabled
          holds="đã khóa"
          label="Tên tệp"
          onValueChange={onValueChange}
        />,
      );
      const element = screen.getByRole("textbox", { name: "Tên tệp" });

      await user.tab();
      await user.type(element, "a");

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(element).toHaveValue("đã khóa");
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe("with something beside its input", () => {
    it("is described by its prefix and its suffix, before its description and its error, and is named by its label alone", () => {
      render(
        <TextField
          description="Chỉ chữ thường."
          error="Tên này đã có."
          icon={<svg />}
          label="Tên miền"
          prefix="https://"
          suffix=".vidu.vn"
        />,
      );

      expect(
        screen.getByRole("textbox", { name: "Tên miền" }),
      ).toHaveAccessibleDescription(
        "https:// .vidu.vn Chỉ chữ thường. Tên này đã có.",
      );
    });

    it("hides its icon from a screen reader", () => {
      render(
        <TextField icon={<svg data-testid="la-thu" />} label="Thư điện tử" />,
      );

      expect(screen.getByTestId("la-thu").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(
        screen.getByRole("textbox", { name: "Thư điện tử" }),
      ).not.toHaveAttribute("aria-describedby");
    });

    it("gives what is typed alone, without its prefix and its suffix", async () => {
      expect.assertions(1);

      const user = setupUser();
      const onValueChange = vi.fn<OnValueChange>();
      render(
        <TextField
          label="Tên miền"
          onValueChange={onValueChange}
          prefix="https://"
          suffix=".vidu.vn"
        />,
      );

      await user.type(screen.getByRole("textbox", { name: "Tên miền" }), "gom");

      expect(onValueChange).toHaveBeenLastCalledWith("gom");
    });

    it.each([
      ["https://", true],
      ["@", true],
      ["+84", false],
      ["VND", false],
    ] as const)(
      "writes what is typed right after %s: %s",
      (prefix: string, joined: boolean) => {
        render(<TextField label="Giá trị" prefix={prefix} />);

        expect("joined" in screen.getByText(prefix).dataset).toBe(joined);
      },
    );

    it("leaves the focus where it is for a press of the right button on the box", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(<TextField label="Đường dẫn" prefix="https://" />);

      await user.pointer({
        keys: "[MouseRight]",
        target: screen.getByRole("presentation"),
      });

      expect(screen.getByRole("textbox")).not.toHaveFocus();
    });

    it("gives its input the focus for a press on the box, and leaves it where it is for a press on a button", async () => {
      expect.assertions(4);

      const user = setupUser();
      const pressed = vi.fn<() => void>();
      render(
        <TextField
          actions={
            <button onClick={pressed} type="button">
              Sao chép
            </button>
          }
          icon={<svg />}
          label="Đường dẫn"
        />,
      );
      const element = screen.getByRole("textbox", { name: "Đường dẫn" });

      expect(element).not.toHaveFocus();

      await user.click(screen.getByRole("presentation"));

      expect(element).toHaveFocus();

      await user.click(screen.getByRole("button", { name: "Sao chép" }));

      expect(pressed).toHaveBeenCalledOnce();
      expect(screen.getByRole("button", { name: "Sao chép" })).toHaveFocus();
    });

    it("keeps the focus in its input when a button comes once something is typed", async () => {
      expect.assertions(3);

      const user = setupUser();
      const { rerender } = render(
        <TextField actions={undefined} label="Mã giảm giá" />,
      );
      const element = screen.getByRole("textbox", { name: "Mã giảm giá" });

      await user.type(element, "tết");
      rerender(
        <TextField
          actions={<button type="button">Xóa</button>}
          label="Mã giảm giá"
        />,
      );

      expect(screen.getByRole("button", { name: "Xóa" })).toBeVisible();
      expect(element).toHaveFocus();
      expect(element).toHaveValue("tết");
    });
  });
});
