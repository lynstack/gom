import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";

import { Switch, switchRecipe } from "./switch.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnCheckedChange = (checked: boolean) => void;

/** A switch that an app holds: it turns when a person turns it, and tells `onCheckedChange` each time. */
function Held(props: {
  readonly on?: boolean;
  readonly onCheckedChange?: OnCheckedChange;
}): ReactNode {
  const [checked, setChecked] = useState(props.on ?? false);
  return (
    <Switch
      checked={checked}
      description="Báo khi có tin nhắn mới."
      label="Thông báo"
      onCheckedChange={(next: boolean) => {
        setChecked(next);
        props.onCheckedChange?.(next);
      }}
    />
  );
}

describe(Switch, () => {
  it("is a switch named by its label alone, and described by its description", () => {
    render(
      <Switch
        checked={false}
        description="Báo khi có tin nhắn mới."
        label="Thông báo"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = screen.getByRole("switch", { name: "Thông báo" });

    expect(element).toHaveAccessibleDescription("Báo khi có tin nhắn mới.");
    expect(element).toHaveAttribute("type", "checkbox");
    expect(element).toBeEnabled();
    expect(element).not.toHaveAttribute("aria-disabled");
  });

  it("has no description when the app gives none", () => {
    render(
      <Switch
        checked={false}
        label="Thông báo"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = screen.getByRole("switch", { name: "Thông báo" });

    expect(element).not.toHaveAttribute("aria-describedby");
    expect(element).toHaveAccessibleDescription("");
  });

  it.each([
    [false, "off"],
    [true, "on"],
  ])("with checked %s, reads as %s", (checked: boolean) => {
    render(
      <Switch
        checked={checked}
        label="Thông báo"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );

    const element = screen.getByRole<HTMLInputElement>("switch", {
      name: "Thông báo",
    });

    expect(element.checked).toBe(checked);
  });

  it("wears exactly the classes of its recipe on each part, and the app's own on the row", () => {
    render(
      <Switch
        checked={false}
        className="w-full"
        description="Báo khi có tin nhắn mới."
        label="Thông báo"
        onCheckedChange={vi.fn<OnCheckedChange>()}
      />,
    );
    const input = screen.getByRole("switch", { name: "Thông báo" });
    const label = screen.getByText("Thông báo");
    const track = input.nextElementSibling;

    expect({
      helperText: screen.getByText("Báo khi có tin nhắn mới.").className,
      hiddenInput: input.className,
      label: label.className,
      root: input.closest("label")?.className,
      text: label.parentElement?.className,
      thumb: track?.firstElementChild?.className,
      control: track?.className,
    }).toStrictEqual(switchRecipe({ classNames: { root: "w-full" } }));

    expect(unnamedParts(switchRecipe())).toStrictEqual([]);
  });

  it.each([
    ["the switch", (): HTMLElement => screen.getByRole("switch")],
    ["its label", (): HTMLElement => screen.getByText("Thông báo")],
    [
      "its description",
      (): HTMLElement => screen.getByText("Báo khi có tin nhắn mới."),
    ],
  ])(
    "is turned on by a press on %s, and off by the next",
    async (_part: string, pressed: () => HTMLElement) => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      render(<Held onCheckedChange={onCheckedChange} />);
      const element = screen.getByRole<HTMLInputElement>("switch", {
        name: "Thông báo",
      });

      await user.click(pressed());

      expect(onCheckedChange).toHaveBeenLastCalledWith(true);
      expect(element.checked).toBe(true);

      await user.click(pressed());

      expect(onCheckedChange).toHaveBeenLastCalledWith(false);
      expect(element.checked).toBe(false);
    },
  );

  it("is turned by Space, and keeps the focus", async () => {
    expect.assertions(4);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(<Held on onCheckedChange={onCheckedChange} />);
    const element = screen.getByRole<HTMLInputElement>("switch", {
      name: "Thông báo",
    });

    await user.tab();
    await user.keyboard(" ");

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(element.checked).toBe(false);

    await user.keyboard(" ");

    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    expect(element).toHaveFocus();
  });

  it("is not turned by Enter", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(<Held onCheckedChange={onCheckedChange} />);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("switch", { name: "Thông báo" })).toHaveFocus();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("shows what the app holds: a press that the app does not take changes nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onCheckedChange = vi.fn<OnCheckedChange>();
    render(
      <Switch
        checked={false}
        label="Thông báo"
        onCheckedChange={onCheckedChange}
      />,
    );
    const element = screen.getByRole<HTMLInputElement>("switch", {
      name: "Thông báo",
    });

    await user.click(element);

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(element.checked).toBe(false);
  });

  describe("while busy", () => {
    it("reads as disabled, and keeps the focus it has", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      const { rerender } = render(
        <Switch checked label="Sao lưu" onCheckedChange={onCheckedChange} />,
      );
      await user.tab();
      const element = screen.getByRole("switch", { name: "Sao lưu" });

      expect(element).toHaveFocus();

      rerender(
        <Switch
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

    it("can still be reached by Tab", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(
        <Switch
          busy
          checked
          label="Sao lưu"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );

      await user.tab();

      expect(screen.getByRole("switch", { name: "Sao lưu" })).toHaveFocus();
    });

    it("ignores a press and Space, and stays as the app holds it", async () => {
      expect.assertions(2);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      render(
        <Switch
          busy
          checked
          label="Sao lưu"
          onCheckedChange={onCheckedChange}
        />,
      );
      const element = screen.getByRole<HTMLInputElement>("switch", {
        name: "Sao lưu",
      });

      await user.click(element);
      await user.click(screen.getByText("Sao lưu"));
      await user.keyboard(" ");

      expect(onCheckedChange).not.toHaveBeenCalled();
      expect(element.checked).toBe(true);
    });
  });

  describe("when disabled", () => {
    it("takes no press and no focus", async () => {
      expect.assertions(4);

      const user = setupUser();
      const onCheckedChange = vi.fn<OnCheckedChange>();
      render(
        <Switch
          checked={false}
          disabled
          label="Chia sẻ vị trí"
          onCheckedChange={onCheckedChange}
        />,
      );
      const element = screen.getByRole<HTMLInputElement>("switch", {
        name: "Chia sẻ vị trí",
      });

      await user.click(screen.getByText("Chia sẻ vị trí"));
      await user.tab();

      expect(element).toBeDisabled();
      expect(element).not.toHaveFocus();
      expect(onCheckedChange).not.toHaveBeenCalled();
      expect(element.checked).toBe(false);
    });
  });

  it.each<[string, ReactNode]>([
    ["false", false],
    ["an empty string", ""],
  ])(
    "with %s for its description has none: no part is drawn for it, and nothing describes the switch",
    (_name: string, description: ReactNode) => {
      const { container } = render(
        <Switch
          checked={false}
          description={description}
          label="Thông báo"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );

      expect(screen.getByRole("switch")).not.toHaveAttribute(
        "aria-describedby",
      );
      expect(
        container.querySelectorAll('[data-part="helper-text"]'),
      ).toHaveLength(0);
    },
  );

  describe("in a form", () => {
    it.each<[boolean, readonly (readonly [string, string])[]]>([
      [true, [["notify", "on"]]],
      [false, []],
    ])(
      "with a name and checked %j, is sent as a checkbox is: %j",
      (checked: boolean, sent: readonly (readonly [string, string])[]) => {
        render(
          <form aria-label="Cài đặt">
            <Switch
              checked={checked}
              label="Thông báo"
              name="notify"
              onCheckedChange={vi.fn<OnCheckedChange>()}
            />
          </form>,
        );

        expect([
          ...new FormData(screen.getByRole<HTMLFormElement>("form")).entries(),
        ]).toStrictEqual(sent);
      },
    );

    it("with no name has none, and is not sent at all", () => {
      render(
        <form aria-label="Cài đặt">
          <Switch
            checked
            label="Thông báo"
            onCheckedChange={vi.fn<OnCheckedChange>()}
          />
        </form>,
      );

      expect(screen.getByRole("switch")).not.toHaveAttribute("name");
      expect([
        ...new FormData(screen.getByRole<HTMLFormElement>("form")).entries(),
      ]).toStrictEqual([]);
    });
  });

  describe("for the app's own use", () => {
    it("gives its ref the input, which takes the focus", () => {
      const ref = createRef<HTMLInputElement>();
      render(
        <Switch
          checked={false}
          label="Thông báo"
          onCheckedChange={vi.fn<OnCheckedChange>()}
          ref={ref}
        />,
      );

      ref.current?.focus();

      expect(ref.current).toBe(screen.getByRole("switch"));
      expect(screen.getByRole("switch")).toHaveFocus();
    });

    it("puts its id on the input, and makes the ids of its words from it, so that it is still named and described", () => {
      render(
        <Switch
          checked={false}
          description="Báo khi có tin nhắn mới."
          id="thong-bao"
          label="Thông báo"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );
      const element = screen.getByRole("switch", { name: "Thông báo" });

      expect(element).toHaveAttribute("id", "thong-bao");
      expect([
        element.getAttribute("aria-labelledby"),
        element.getAttribute("aria-describedby"),
      ]).toStrictEqual(["thong-bao-label", "thong-bao-description"]);
      expect(element).toHaveAccessibleDescription("Báo khi có tin nhắn mới.");
    });

    it("puts an attribute of the app's own on its root, where none takes the place of the part's name", () => {
      render(
        <Switch
          checked={false}
          data-part="của-app"
          data-testid="thong-bao"
          label="Thông báo"
          onCheckedChange={vi.fn<OnCheckedChange>()}
        />,
      );
      const root = screen.getByTestId("thong-bao");

      expect(root.tagName).toBe("LABEL");
      expect(root).toHaveAttribute("data-part", "root");
      expect(screen.getByRole("switch")).not.toHaveAttribute("data-testid");
    });
  });
});
