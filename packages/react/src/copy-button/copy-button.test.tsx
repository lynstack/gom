import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import { act, render, screen } from "@testing-library/react";
import { createElement, createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import type { MockInstance } from "vitest";
import { setupUser } from "@gom/vitest-config/user";

import { CopyButton, copyButtonRecipe } from "./copy-button.entry.ts";
import type { CopyButtonProps } from "./copy-button.entry.ts";
import { buttonRecipe } from "@lynstack/gom-core/button";
import { iconButtonRecipe } from "@lynstack/gom-core/icon-button";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// What the clipboard holds, its width, its icon's size and where its
// tooltip stands are tested in a browser
// (`apps/site/browser/copy-button.test.ts`).

type WriteText = (text: string) => Promise<void>;

/** A copy button for a link, with `props` over its own. */
function linking(
  props?: Partial<CopyButtonProps>,
): ReturnType<typeof createElement> {
  return createElement(CopyButton, {
    copiedLabel: "Đã sao chép",
    failedLabel: "Không sao chép được",
    label: "Sao chép liên kết",
    value: "https://vidu.vn/bat-com",
    ...props,
  } as CopyButtonProps);
}

/** Who presses the button, on a clock that the test moves, and the clipboard, which takes what is written to it. */
function person(): {
  readonly user: ReturnType<typeof setupUser>;
  readonly writeText: MockInstance<WriteText>;
} {
  vi.useFakeTimers();
  // It gives the page a clipboard, which jsdom has none of.
  const user = setupUser();
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue();
  return { user, writeText };
}

/** The button, by what its name starts with before a press and after it. */
function button(): HTMLElement {
  return screen.getByRole("button", { name: /^Sao chép liên kết/u });
}

/** What the button shows now, of all that it may show. */
function shown(): readonly (string | null)[] {
  return [
    ...document.querySelectorAll("[data-part=indicator]:not([data-hidden])"),
  ].map((element: Element) => element.textContent);
}

/** Lets `ms` go by. */
async function pass(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe(CopyButton, () => {
  it("copies its value at a press, and shows and says that it did, for 2 seconds", async () => {
    expect.assertions(5);

    const { user, writeText } = person();
    render(linking());

    await user.click(button());
    await pass(READY_AFTER_MS);

    expect(writeText).toHaveBeenCalledExactlyOnceWith(
      "https://vidu.vn/bat-com",
    );
    expect(shown()).toStrictEqual(["Đã sao chép"]);
    expect(said("polite")).toContain("Đã sao chép");

    await pass(1700);

    expect(shown()).toStrictEqual(["Đã sao chép"]);

    await pass(300);

    expect(shown()).toStrictEqual(["Sao chép liên kết"]);
  });

  it("has in its name the words that it shows after a press, and holds the room of the words that say it copied before one", async () => {
    expect.assertions(4);

    const { user } = person();
    render(linking());

    expect(screen.getByText("Đã sao chép")).toHaveAttribute("data-hidden");
    expect(screen.queryByText("Không sao chép được")).toBeNull();

    await user.click(button());
    await pass(0);

    expect(button()).toHaveFocus();
    expect(button()).toHaveAccessibleName("Sao chép liên kết Đã sao chép");
  });

  it("shows and says, over what is being read, that it could not copy, for 4 seconds", async () => {
    expect.assertions(4);

    const { user, writeText } = person();
    writeText.mockRejectedValue(new Error("Write permission denied."));
    render(linking());

    await user.click(button());
    await pass(READY_AFTER_MS);

    expect(shown()).toStrictEqual(["Không sao chép được"]);
    expect(said("assertive")).toContain("Không sao chép được");

    await pass(3700);

    expect(shown()).toStrictEqual(["Không sao chép được"]);

    await pass(300);

    expect(shown()).toStrictEqual(["Sao chép liên kết"]);
  });

  it("asks for its value at the press when it is a function, and not before", async () => {
    expect.assertions(3);

    const { user, writeText } = person();
    const value = vi.fn<() => string>(() => "mã 42");
    render(linking({ value }));

    expect(value).not.toHaveBeenCalled();

    await user.click(button());
    await pass(0);

    expect(value).toHaveBeenCalledOnce();
    expect(writeText).toHaveBeenCalledExactlyOnceWith("mã 42");
  });

  it.each([
    [
      "throws",
      (): string => {
        throw new Error("Nothing to copy.");
      },
    ],
    [
      "does not load",
      async (): Promise<string> => {
        await Promise.reject(new Error("The server is down."));
        return "";
      },
    ],
  ])(
    "says that it could not copy when its value %s",
    async (_how: string, value: () => Promise<string> | string) => {
      expect.assertions(1);

      const { user } = person();
      render(linking({ value }));

      await user.click(button());
      await pass(0);

      expect(shown()).toStrictEqual(["Không sao chép được"]);
    },
  );

  it("shows what came of the second of two presses for its whole time", async () => {
    expect.assertions(2);

    const { user } = person();
    render(linking());

    await user.click(button());
    await pass(1500);
    await user.click(button());
    await pass(0);
    await pass(1500);

    expect(shown()).toStrictEqual(["Đã sao chép"]);

    await pass(500);

    expect(shown()).toStrictEqual(["Sao chép liên kết"]);
  });

  it("shows nothing of a press whose text arrives after that of a later one", async () => {
    expect.assertions(3);

    const { user } = person();
    const { readable, writable } = new TransformStream<Uint8Array>();
    const first = new Response(readable).text();
    const value = vi
      .fn<() => Promise<string> | string>(() => "mã 42")
      .mockReturnValueOnce(first);
    render(linking({ value }));

    await user.click(button());
    await user.click(button());
    await pass(0);

    expect(shown()).toStrictEqual(["Đã sao chép"]);

    await writable.abort();
    await pass(0);

    expect(shown()).toStrictEqual(["Đã sao chép"]);
    expect(said("assertive")).not.toContain("Không sao chép được");
  });

  it("with its label hidden shows its icon alone, and what came of a press in its tooltip", async () => {
    expect.assertions(5);

    const { user } = person();
    render(linking({ labelHidden: true }));

    expect(shown()).toStrictEqual([""]);
    expect(button()).toHaveAttribute("aria-describedby", "");

    await user.click(button());
    await pass(0);

    expect(screen.getByText("Đã sao chép")).toBeVisible();
    expect(button()).toHaveAttribute("aria-describedby", "");

    await pass(2000);

    // The words stay what they are while the tooltip leaves.
    expect(screen.queryByText("Sao chép liên kết")).toBeNull();
  });

  it("wears the classes of a button, or of an icon button with its label hidden, with the app's own", () => {
    const { rerender } = render(
      linking({ className: "ms-auto", size: "sm", variant: "outline" }),
    );

    expect(button().className).toBe(
      buttonRecipe({ className: "ms-auto", size: "sm", variant: "outline" }),
    );
    expect(unnamedParts(copyButtonRecipe({ size: "sm" }))).toStrictEqual([]);

    rerender(linking({ labelHidden: true, size: "sm" }));

    expect(button().className).toBe(iconButtonRecipe({ size: "sm" }));
    expect(
      unnamedParts(copyButtonRecipe({ labelHidden: true, size: "sm" })),
    ).toStrictEqual([]);
  });

  it("shows the app's own icon before a press", () => {
    render(linking({ icon: <svg data-testid="lien-ket" /> }));

    expect(screen.getByTestId("lien-ket").parentElement).not.toHaveAttribute(
      "data-hidden",
    );
  });

  it("gives its button the app's ref, id and data attributes, and submits no form", () => {
    const ref = createRef<HTMLButtonElement>();
    render(linking({ "data-testid": "chep", id: "chep-lien-ket", ref }));

    expect(ref.current).toBe(button());
    expect(button()).toHaveAttribute("id", "chep-lien-ket");
    expect(button()).toHaveAttribute("data-testid", "chep");
    expect(button()).toHaveAttribute("type", "button");
  });

  it("copies nothing while it is disabled", async () => {
    expect.assertions(2);

    const { user, writeText } = person();
    render(linking({ disabled: true }));

    await user.click(button());

    expect(button()).toBeDisabled();
    expect(writeText).not.toHaveBeenCalled();
  });
});
