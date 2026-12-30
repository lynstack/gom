import {
  Accordion,
  AccordionItem,
  accordionRecipe,
} from "./accordion.entry.ts";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import type { AccordionProps } from "./accordion.entry.ts";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: readonly string[]) => void;

// How an item opens over time, and what the browser's find in page does,
// are tested in a browser (`apps/site/browser/accordion.test.ts`): jsdom
// runs no animation and finds no word.

/** Three questions. */
function questions(): ReactNode {
  return (
    <>
      <AccordionItem title="Có cần tài khoản không?" value="tai-khoan">
        Không cần.
      </AccordionItem>
      <AccordionItem title="Giữ trong bao lâu?" value="bao-lau">
        Ba mươi ngày.
      </AccordionItem>
      <AccordionItem title="Thu hồi được không?" value="thu-hoi">
        Lúc nào cũng được.
      </AccordionItem>
    </>
  );
}

/** Lets Ark UI go on: it opens and closes in the frame after a press. */
async function settle(): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(100);
  });
}

/** Draws `accordion` on a faked clock, once Ark UI has seen that it is in a browser. */
async function drawn(accordion: ReactNode): Promise<ReturnType<typeof render>> {
  vi.useFakeTimers();
  const page = render(accordion);
  await settle();
  return page;
}

/** An accordion of three questions with what a test gives it. */
function accordionOf(
  given: Readonly<Omit<AccordionProps, "children">>,
): ReactNode {
  const props: AccordionProps = { children: questions(), ...given };
  return createElement(Accordion, props);
}

/** Draws an accordion of three questions as `drawn` does. */
async function draw(
  given: Readonly<Omit<AccordionProps, "children">> = {},
): Promise<ReturnType<typeof render>> {
  const page = await drawn(accordionOf(given));
  return page;
}

/** The button of the item whose title is `title`. */
function row(title: string): HTMLElement {
  return screen.getByRole("button", { name: title });
}

/** Presses the row whose title is `title`, and lets it open or close. */
async function press(
  user: ReturnType<typeof setupUser>,
  title: string,
): Promise<void> {
  await user.click(row(title));
  await settle();
}

/** Which of the three items are open, as a screen reader is told. */
function opened(): readonly (string | null)[] {
  return screen
    .getAllByRole("button")
    .filter((button: Element) => button.matches('[aria-expanded="true"]'))
    .map((button: Element) => button.textContent);
}

/** The element of the content that holds `words`. */
function contentOf(words: string): HTMLElement {
  const content = screen
    .getByText(words)
    .closest<HTMLElement>('[data-part="item-content"]');
  if (content === null) {
    throw new Error(`Nothing holds ${words}.`);
  }
  return content;
}

describe(Accordion, () => {
  it("is a button for each item, which says whether it is open and names what it opens", async () => {
    expect.assertions(4);

    await draw({ defaultValue: ["bao-lau"] });

    expect(opened()).toStrictEqual(["Giữ trong bao lâu?"]);
    expect(
      screen.getByRole("region", { name: "Giữ trong bao lâu?" }),
    ).toHaveTextContent("Ba mươi ngày.");
    expect(row("Giữ trong bao lâu?")).toHaveAttribute(
      "aria-controls",
      contentOf("Ba mươi ngày.").id,
    );
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it.each([2, 3, 4, 5, 6] as const)(
    "with headingLevel %i makes each title a heading of that level",
    async (level: 2 | 3 | 4 | 5 | 6) => {
      expect.assertions(1);

      await draw({ headingLevel: level });

      expect(
        screen
          .getAllByRole("heading", { level })
          .map((heading: Element) => heading.textContent),
      ).toStrictEqual([
        "Có cần tài khoản không?",
        "Giữ trong bao lâu?",
        "Thu hồi được không?",
      ]);
    },
  );

  it("says in each arrow whether its item is open, which turns it", async () => {
    expect.assertions(2);

    const user = setupUser();
    const { container } = await draw({ defaultValue: ["bao-lau"] });
    const turned = (): readonly boolean[] =>
      [...container.querySelectorAll("[data-part='item-indicator']")].map(
        (arrow: Element) => arrow.matches('[data-state="open"]'),
      );

    expect(turned()).toStrictEqual([false, true, false]);

    await press(user, "Thu hồi được không?");

    expect(turned()).toStrictEqual([false, true, true]);
  });

  it("opens each item that is pressed and leaves the others, and tells the app each one that is open", async () => {
    expect.assertions(5);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    await draw({ onValueChange });

    await press(user, "Có cần tài khoản không?");
    await press(user, "Thu hồi được không?");

    expect(onValueChange).toHaveBeenLastCalledWith(["tai-khoan", "thu-hoi"]);
    expect(opened()).toStrictEqual([
      "Có cần tài khoản không?",
      "Thu hồi được không?",
    ]);

    await press(user, "Có cần tài khoản không?");

    expect(onValueChange).toHaveBeenLastCalledWith(["thu-hoi"]);
    expect(onValueChange).toHaveBeenCalledTimes(3);
    expect(opened()).toStrictEqual(["Thu hồi được không?"]);
  });

  it("with single closes the open item as another opens, and lets the open one be closed", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    await draw({ defaultValue: ["tai-khoan"], onValueChange, single: true });

    await press(user, "Thu hồi được không?");

    expect(opened()).toStrictEqual(["Thu hồi được không?"]);
    expect(onValueChange).toHaveBeenLastCalledWith(["thu-hoi"]);

    await press(user, "Thu hồi được không?");

    expect(opened()).toStrictEqual([]);
  });

  it("shows what the app holds: a press that the app does not take opens nothing", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    const { rerender } = await draw({ onValueChange, value: [] });

    await press(user, "Giữ trong bao lâu?");

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["bao-lau"]);
    expect(opened()).toStrictEqual([]);

    rerender(accordionOf({ onValueChange, value: ["bao-lau"] }));
    await settle();

    expect(opened()).toStrictEqual(["Giữ trong bao lâu?"]);
  });

  it("is moved through with the arrow keys, Home and End, and each row is a Tab stop", async () => {
    expect.assertions(5);

    const user = setupUser();
    await draw();

    await user.tab();

    expect(row("Có cần tài khoản không?")).toHaveFocus();

    await user.keyboard("{ArrowDown}");

    expect(row("Giữ trong bao lâu?")).toHaveFocus();

    await user.keyboard("{End}");

    expect(row("Thu hồi được không?")).toHaveFocus();

    await user.keyboard("{Home}");
    await user.tab();

    expect(row("Giữ trong bao lâu?")).toHaveFocus();
    expect(opened()).toStrictEqual([]);
  });

  describe("what is closed", () => {
    it("stays in the page, hidden until the browser finds a word in it", async () => {
      expect.assertions(2);

      await draw({ defaultValue: ["tai-khoan"] });

      expect(contentOf("Ba mươi ngày.")).toHaveAttribute(
        "hidden",
        "until-found",
      );
      expect(contentOf("Không cần.")).not.toHaveAttribute("hidden");
    });

    it("is hidden so again each time it closes", async () => {
      expect.assertions(2);

      const user = setupUser();
      await draw();

      await press(user, "Giữ trong bao lâu?");

      expect(contentOf("Ba mươi ngày.")).not.toHaveAttribute("hidden");

      await press(user, "Giữ trong bao lâu?");

      expect(contentOf("Ba mươi ngày.")).toHaveAttribute(
        "hidden",
        "until-found",
      );
    });

    it("is hidden in the HTML of a server too, which opens what is open", () => {
      const page = document.createElement("div");
      page.innerHTML = renderToString(
        accordionOf({ defaultValue: ["tai-khoan"] }),
      );

      expect(
        [...page.querySelectorAll('[data-part="item-content"]')].map(
          (content: Element) => content.hasAttribute("hidden"),
        ),
      ).toStrictEqual([false, true, true]);
    });

    it.each<[boolean, readonly string[]]>([
      [false, ["tai-khoan", "bao-lau"]],
      [true, ["bao-lau"]],
    ])(
      "opens when the browser finds a word in it, with single %j, and tells the app",
      async (single: boolean, open: readonly string[]) => {
        expect.assertions(2);

        const onValueChange = vi.fn<OnValueChange>();
        await draw({ defaultValue: ["tai-khoan"], onValueChange, single });

        fireEvent(
          contentOf("Ba mươi ngày."),
          new Event("beforematch", { bubbles: true }),
        );
        await settle();

        expect(onValueChange).toHaveBeenCalledExactlyOnceWith(open);
        expect(contentOf("Ba mươi ngày.")).not.toHaveAttribute("hidden");
      },
    );

    it("opens with an accordion inside it that the word is in, and an open one stays as it is", async () => {
      expect.assertions(1);

      const onValueChange = vi.fn<OnValueChange>();
      const inner = (
        <AccordionItem title="Trong" value="trong">
          Từ cần tìm.
        </AccordionItem>
      );
      await drawn(
        <Accordion defaultValue={["ngoai"]} onValueChange={onValueChange}>
          <AccordionItem title="Ngoài" value="ngoai">
            <Accordion>{inner}</Accordion>
          </AccordionItem>
        </Accordion>,
      );

      fireEvent(
        contentOf("Từ cần tìm."),
        new Event("beforematch", { bubbles: true }),
      );
      await settle();

      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe("for the app's own use", () => {
    it("gives its ref its root, and its id and its data to it, where none takes the place of the part's name", async () => {
      expect.assertions(3);

      const ref = createRef<HTMLDivElement>();
      await drawn(
        <Accordion
          data-part="của-app"
          data-testid="cau-hoi"
          id="cau-hoi"
          ref={ref}
        >
          {questions()}
        </Accordion>,
      );

      expect(ref.current).toBe(screen.getByTestId("cau-hoi"));
      expect(ref.current).toHaveAttribute("id", "cau-hoi");
      expect(ref.current).toHaveAttribute("data-part", "root");
    });
  });
});

describe(AccordionItem, () => {
  it.each(["plain", "card"] as const)(
    "wears exactly the classes of its recipe on each part, in %s",
    async (variant: "card" | "plain") => {
      expect.assertions(3);

      await drawn(
        <Accordion className="w-full" variant={variant}>
          <AccordionItem
            className="col-span-2"
            detail="Tắt"
            icon={<svg aria-hidden="true" />}
            title="Mã hóa"
            value="ma-hoa"
          >
            Chọn cách mã hóa.
          </AccordionItem>
        </Accordion>,
      );

      expect(
        unnamedParts(accordionRecipe({ detailed: true, variant })),
      ).toStrictEqual([]);
      expect(document.querySelector('[data-part="root"]')).toHaveClass(
        "w-full",
      );
      expect(document.querySelector('[data-part="item"]')).toHaveClass(
        "col-span-2",
      );
    },
  );

  it("says its detail with its title, and draws no part for what it is not given", async () => {
    expect.assertions(3);

    await drawn(
      <Accordion>
        <AccordionItem detail="Còn 7 ngày" title="Thời hạn" value="thoi-han">
          Tự xóa.
        </AccordionItem>
        <AccordionItem detail="" title="Thiết bị" value="thiet-bi">
          Năm thiết bị.
        </AccordionItem>
      </Accordion>,
    );

    expect(
      screen.getByRole("button", { name: /^Thời hạn\s*Còn 7 ngày$/u }),
    ).toBeInTheDocument();
    expect(row("Thiết bị")).toBeInTheDocument();
    expect(
      document.querySelectorAll('[data-part="detail"], [data-part="icon"]'),
    ).toHaveLength(1);
  });

  it("keeps what was typed in it while it is closed", async () => {
    expect.assertions(1);

    const user = setupUser();
    await drawn(
      <Accordion defaultValue={["ten"]}>
        <AccordionItem title="Tên" value="ten">
          <input aria-label="Tên hiển thị" defaultValue="" />
        </AccordionItem>
      </Accordion>,
    );

    await user.type(screen.getByRole("textbox"), "Hằng");
    await press(user, "Tên");
    await press(user, "Tên");

    expect(screen.getByRole("textbox")).toHaveValue("Hằng");
  });

  it("gives its ref and its id to its button, by which the arrow keys and what it opens find it, and its data to the item", async () => {
    expect.assertions(5);

    const user = setupUser();
    const ref = createRef<HTMLButtonElement>();
    await drawn(
      <Accordion defaultValue={["hai"]}>
        <AccordionItem title="Một" value="mot">
          Nội dung một.
        </AccordionItem>
        <AccordionItem
          data-part="của-app"
          data-testid="muc-hai"
          id="nut-hai"
          ref={ref}
          title="Hai"
          value="hai"
        >
          Nội dung hai.
        </AccordionItem>
        <AccordionItem title="Ba" value="ba">
          Nội dung ba.
        </AccordionItem>
      </Accordion>,
    );

    expect(ref.current).toBe(row("Hai"));
    expect(ref.current).toHaveAttribute("id", "nut-hai");
    expect(screen.getByRole("region", { name: "Hai" })).toHaveAttribute(
      "aria-labelledby",
      "nut-hai",
    );
    expect(screen.getByTestId("muc-hai")).toHaveAttribute("data-part", "item");

    ref.current?.focus();
    await user.keyboard("{ArrowDown}");

    expect(row("Ba")).toHaveFocus();
  });

  it("is open for the app that holds it, by its value", async () => {
    expect.assertions(1);

    const user = setupUser();
    await drawn(<Held />);

    await press(user, "Một");

    expect(screen.getByRole("status")).toHaveTextContent("mot");
  });
});

/** An accordion that an app holds, which writes what is open. */
function Held(): ReactNode {
  const [open, setOpen] = useState<readonly string[]>([]);
  return (
    <>
      <output>{open.join(" ")}</output>
      <Accordion onValueChange={setOpen} value={open}>
        <AccordionItem title="Một" value="mot">
          Nội dung một.
        </AccordionItem>
      </Accordion>
    </>
  );
}
