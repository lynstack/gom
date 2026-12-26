import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Tab, TabList, TabPanel, Tabs, tabsRecipe } from "./tabs.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnValueChange = (value: string) => void;

// How a set of tabs looks, and how a row scrolls, are tested in a
// browser (`apps/site/browser/tabs.test.ts`): jsdom lays nothing out. So
// is the tab that an arrow selects as it moves: Ark UI selects it in the
// frame that moves the focus, once the browser has told it where the
// focus is, and jsdom tells it only after the frame. And so is a panel
// that leaves the focus to the control it holds: Ark UI looks for a
// control that is laid out.

/** The tabs and the panels of these tests: three tabs, of which the third cannot be selected, and one more. */
function parts(): ReactNode {
  return (
    <>
      <TabList label="Cài đặt giọng đọc">
        <Tab value="chung">Chung</Tab>
        <Tab value="thanh-vien">Thành viên</Tab>
        <Tab disabled value="thong-bao">
          Thông báo
        </Tab>
        <Tab value="nang-cao">Nâng cao</Tab>
      </TabList>
      <TabPanel value="chung">Tên của giọng đọc</TabPanel>
      <TabPanel value="thanh-vien">
        <input aria-label="Mời một người" defaultValue="" />
      </TabPanel>
      <TabPanel value="thong-bao">Chưa có gì</TabPanel>
      <TabPanel value="nang-cao">Tốc độ đọc</TabPanel>
    </>
  );
}

/** A set of tabs whose app holds the selected tab, as an app does, and tells of each change. */
function Held(props: {
  readonly children?: ReactNode;
  readonly onValueChange?: OnValueChange;
  readonly orientation?: "horizontal" | "vertical";
}): ReactNode {
  const [value, setValue] = useState("chung");
  return (
    <Tabs
      onValueChange={(next: string) => {
        props.onValueChange?.(next);
        setValue(next);
      }}
      orientation={props.orientation}
      value={value}
    >
      {props.children ?? parts()}
    </Tabs>
  );
}

/** Two tabs and their panels, each with an id of the app's, in a list that has one. */
function named(): ReactNode {
  return (
    <>
      <TabList id="cac-tab" label="Cài đặt giọng đọc">
        <Tab id="tab-chung" value="chung">
          Chung
        </Tab>
        <Tab id="tab-thanh-vien" value="thanh-vien">
          Thành viên
        </Tab>
      </TabList>
      <TabPanel id="phan-chung" value="chung">
        Tên của giọng đọc
      </TabPanel>
      <TabPanel id="phan-thanh-vien" value="thanh-vien">
        Mời một người
      </TabPanel>
    </>
  );
}

/** The `id` of `element`, an app's `data-testid` on it, and its name as a part. */
function signsOf(element: Element | null): readonly (string | undefined)[] {
  return ["id", "data-testid", "data-part"].map(
    (name: string) => element?.getAttribute(name) ?? undefined,
  );
}

/** The tab named `name`. */
function tab(name: string): HTMLElement {
  return screen.getByRole("tab", { name });
}

/** The name of the tab that is selected. */
function selected(): string | null {
  return screen.getByRole("tab", { selected: true }).textContent;
}

/**
 * Waits until `holds` is true: Ark UI moves the focus, and selects the
 * tab it moved to, a frame after the key.
 */
async function until(holds: () => boolean, what: string): Promise<void> {
  await waitFor(() => {
    if (!holds()) {
      throw new Error(`Still waiting until ${what}.`);
    }
  });
}

/** Waits until the tab named `name` has the focus. */
async function movedTo(name: string): Promise<void> {
  await until(
    () => document.activeElement === tab(name),
    `the tab ${name} has the focus`,
  );
}

/**
 * Draws `tabs`, and waits until Ark UI has seen that it is in a browser,
 * which it tells each tab a moment after the first paint.
 */
async function draw(tabs: ReactNode): Promise<HTMLElement> {
  const { container } = await drawn(tabs);
  return container;
}

/** Draws `tabs` as `draw` does, and gives what draws them again. */
async function drawn(tabs: ReactNode): Promise<ReturnType<typeof render>> {
  const page = render(tabs);
  await until(
    () =>
      !screen
        .getAllByRole("tab")
        .some((one: Element) => one.matches("[data-ssr]")),
    "the tabs are in a browser",
  );
  return page;
}

describe(Tabs, () => {
  it("is a list of tabs named by its label, which says which tab is selected and which cannot be", async () => {
    expect.assertions(5);

    await draw(<Held />);

    const list = screen.getByRole("tablist", { name: "Cài đặt giọng đọc" });
    const tabs = screen.getAllByRole("tab");

    expect(list).toHaveAttribute("aria-orientation", "horizontal");
    expect(tabs.map((one: Element) => one.textContent)).toStrictEqual([
      "Chung",
      "Thành viên",
      "Thông báo",
      "Nâng cao",
    ]);
    expect(
      tabs.map((one: Element) => one.getAttribute("aria-selected")),
    ).toStrictEqual(["true", "false", "false", "false"]);
    expect(tab("Thông báo")).toBeDisabled();
    expect(tab("Chung")).toHaveAttribute("type", "button");
  });

  it("shows the panel of the selected tab, named by that tab, and keeps every other in the page, hidden", async () => {
    expect.assertions(5);

    const container = await draw(<Held />);

    const panel = screen.getByRole("tabpanel", { name: "Chung" });

    expect(panel).toHaveTextContent(/^Tên của giọng đọc$/u);
    expect(tab("Chung")).toHaveAttribute("aria-controls", panel.id);
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(container.querySelectorAll("[role='tabpanel']")).toHaveLength(4);
    expect(
      container.querySelectorAll("[role='tabpanel'][hidden]"),
    ).toHaveLength(3);
  });

  it("selects the tab that a person presses, and tells the app once", async () => {
    expect.assertions(3);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    await draw(<Held onValueChange={onValueChange} />);

    await user.click(tab("Nâng cao"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("nang-cao");
    expect(selected()).toBe("Nâng cao");
    expect(
      screen.getByRole("tabpanel", { name: "Nâng cao" }),
    ).toHaveTextContent(/^Tốc độ đọc$/u);
  });

  it("shows what the app says: a press that the app does not take selects nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    await draw(
      <Tabs onValueChange={onValueChange} value="chung">
        {parts()}
      </Tabs>,
    );

    await user.click(tab("Nâng cao"));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("nang-cao");
    expect(selected()).toBe("Chung");
  });

  it("takes no press on a disabled tab", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onValueChange = vi.fn<OnValueChange>();
    await draw(<Held onValueChange={onValueChange} />);

    await user.click(tab("Thông báo"));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(selected()).toBe("Chung");
  });

  it("gives the focus by Tab to the selected tab alone, then to the panel, which holds no control", async () => {
    expect.assertions(3);

    const user = setupUser();
    await draw(<Held />);
    const panel = screen.getByRole("tabpanel", { name: "Chung" });
    await until(() => panel.tabIndex === 0, "the panel takes the focus");

    await user.tab();

    expect(tab("Chung")).toHaveFocus();

    await user.tab();

    expect(panel).toHaveFocus();

    await user.tab();

    expect(document.body).toHaveFocus();
  });

  it("makes its row, which scrolls, no stop of Tab of its own: Firefox stops at what scrolls", async () => {
    expect.assertions(1);

    await draw(<Held />);

    expect(screen.getByRole("tablist")).toHaveAttribute("tabindex", "-1");
  });

  it("moves the focus by the right arrow to the next tab, passes over a disabled tab, and goes from the last to the first", async () => {
    expect.assertions(3);

    const user = setupUser();
    await draw(<Held />);
    await user.tab();

    await user.keyboard("{ArrowRight}");
    await movedTo("Thành viên");

    expect(tab("Thành viên")).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    await movedTo("Nâng cao");

    expect(tab("Nâng cao")).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    await movedTo("Chung");

    expect(tab("Chung")).toHaveFocus();
  });

  it("moves the focus by the left arrow to the tab before, and from the first to the last", async () => {
    expect.assertions(2);

    const user = setupUser();
    await draw(<Held />);
    await user.tab();

    await user.keyboard("{ArrowLeft}");
    await movedTo("Nâng cao");

    expect(tab("Nâng cao")).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    await movedTo("Thành viên");

    expect(tab("Thành viên")).toHaveFocus();
  });

  it("moves the focus by End to the last tab and by Home to the first", async () => {
    expect.assertions(2);

    const user = setupUser();
    await draw(<Held />);
    await user.tab();

    await user.keyboard("{End}");
    await movedTo("Nâng cao");

    expect(tab("Nâng cao")).toHaveFocus();

    await user.keyboard("{Home}");
    await movedTo("Chung");

    expect(tab("Chung")).toHaveFocus();
  });

  it("leaves the up and down arrows to the page, in a row", async () => {
    expect.assertions(1);

    const user = setupUser();
    await draw(<Held />);
    await user.tab();

    await user.keyboard("{ArrowDown}{ArrowUp}");
    await user.keyboard("{ArrowRight}");
    await movedTo("Thành viên");

    expect(tab("Thành viên")).toHaveFocus();
  });

  it("keeps what a person typed in a panel while another tab shows", async () => {
    expect.assertions(1);

    const user = setupUser();
    await draw(<Held />);
    await user.click(tab("Thành viên"));
    await user.type(
      screen.getByRole("textbox", { name: "Mời một người" }),
      "Tâm",
    );

    await user.click(tab("Chung"));
    await user.click(tab("Thành viên"));

    expect(screen.getByRole("textbox", { name: "Mời một người" })).toHaveValue(
      "Tâm",
    );
  });

  describe("in a column", () => {
    it("says that it is one, and moves the focus by the down and up arrows, leaving the left and right ones to the page", async () => {
      expect.assertions(3);

      const user = setupUser();
      await draw(<Held orientation="vertical" />);
      await user.tab();

      expect(screen.getByRole("tablist")).toHaveAttribute(
        "aria-orientation",
        "vertical",
      );

      await user.keyboard("{ArrowRight}{ArrowLeft}");
      await user.keyboard("{ArrowDown}");
      await movedTo("Thành viên");

      expect(tab("Thành viên")).toHaveFocus();

      await user.keyboard("{ArrowUp}");
      await movedTo("Chung");
      await user.keyboard("{ArrowUp}");
      await movedTo("Nâng cao");

      expect(tab("Nâng cao")).toHaveFocus();
    });
  });

  it.each(["horizontal", "vertical"] as const)(
    "%s wears on each part exactly the classes of its recipe, with the caller's own",
    async (orientation: "horizontal" | "vertical") => {
      expect.assertions(5);

      const plain = tabsRecipe({ orientation });
      await draw(
        <Tabs
          className="max-w-md"
          onValueChange={vi.fn<OnValueChange>()}
          orientation={orientation}
          value="mot"
        >
          <TabList className="mb-2" label="Ngôn ngữ">
            <Tab className="ms-2" value="mot">
              Ấn để gỡ lỗi
            </Tab>
          </TabList>
          <TabPanel className="mt-2" value="mot">
            Dễ đọc
          </TabPanel>
        </Tabs>,
      );
      const list = screen.getByRole("tablist");
      const only = tab("Ấn để gỡ lỗi");

      expect(list.parentElement?.className).toBe(`${plain.root} max-w-md`);
      expect(list.className).toBe(`${plain.list} mb-2`);
      expect(only.className).toBe(`${plain.trigger} ms-2`);
      expect(only.lastElementChild?.className).toBe(plain.indicator);
      expect(screen.getByRole("tabpanel").className).toBe(
        `${plain.content} mt-2`,
      );
    },
  );

  it("carries each part by the name Ark UI gives it", async () => {
    expect.assertions(1);

    await draw(
      <Tabs onValueChange={vi.fn<OnValueChange>()} value="mot">
        <TabList label="Ngôn ngữ">
          <Tab value="mot">Ấn để gỡ lỗi</Tab>
        </TabList>
        <TabPanel value="mot">Dễ đọc</TabPanel>
      </Tabs>,
    );

    expect(unnamedParts(tabsRecipe())).toStrictEqual([]);
  });

  it("hands the app's ref, id and data attributes to the set and to its list, each under its own name", async () => {
    expect.assertions(4);

    const set = createRef<HTMLDivElement>();
    const list = createRef<HTMLDivElement>();
    await draw(
      <Tabs
        data-part="của-app"
        data-testid="cài-đặt"
        id="cai-dat"
        onValueChange={vi.fn<OnValueChange>()}
        ref={set}
        value="chung"
      >
        <TabList
          data-part="của-app"
          data-testid="các-tab"
          id="cac-tab"
          label="Cài đặt giọng đọc"
          ref={list}
        >
          <Tab value="chung">Chung</Tab>
        </TabList>
        <TabPanel value="chung">Tên của giọng đọc</TabPanel>
      </Tabs>,
    );
    const tabs = screen.getByRole("tablist", { name: "Cài đặt giọng đọc" });

    expect(list.current).toBe(tabs);
    expect(signsOf(tabs)).toStrictEqual(["cac-tab", "các-tab", "list"]);
    expect(set.current).toBe(tabs.parentElement);
    expect(signsOf(set.current)).toStrictEqual(["cai-dat", "cài-đặt", "root"]);
  });

  it("hands the app's ref, id and data attributes to a tab and to a panel, each under its own name", async () => {
    expect.assertions(4);

    const button = createRef<HTMLButtonElement>();
    const panel = createRef<HTMLDivElement>();
    await draw(
      <Tabs onValueChange={vi.fn<OnValueChange>()} value="chung">
        <TabList label="Cài đặt giọng đọc">
          <Tab
            data-part="của-app"
            data-testid="tab-chung"
            id="tab-chung"
            ref={button}
            value="chung"
          >
            Chung
          </Tab>
        </TabList>
        <TabPanel
          data-part="của-app"
          data-testid="phần-chung"
          id="phan-chung"
          ref={panel}
          value="chung"
        >
          Tên của giọng đọc
        </TabPanel>
      </Tabs>,
    );

    expect(button.current).toBe(tab("Chung"));
    expect(signsOf(button.current)).toStrictEqual([
      "tab-chung",
      "tab-chung",
      "trigger",
    ]);
    expect(panel.current).toBe(screen.getByRole("tabpanel", { name: "Chung" }));
    expect(signsOf(panel.current)).toStrictEqual([
      "phan-chung",
      "phần-chung",
      "content",
    ]);
  });

  it("names a panel by its tab and says which panel a tab shows, by the app's ids, as soon as they are drawn", async () => {
    expect.assertions(2);

    render(<Held>{named()}</Held>);

    expect([
      tab("Chung").getAttribute("aria-controls"),
      screen.getByRole("tabpanel").getAttribute("aria-labelledby"),
      tab("Chung").dataset["ownedby"],
    ]).toStrictEqual(["phan-chung", "tab-chung", "cac-tab"]);

    await until(
      () => !tab("Chung").matches("[data-ssr]"),
      "the tabs are in a browser",
    );

    expect(screen.getByRole("tabpanel", { name: "Chung" })).toBeVisible();
  });

  it("draws each part with the app's id on a server", () => {
    const markup = renderToString(<Held>{named()}</Held>);

    expect(
      ["cac-tab", "tab-chung", "tab-thanh-vien", "phan-chung"].map(
        (id: string) => markup.includes(` id="${id}"`),
      ),
    ).toStrictEqual([true, true, true, true]);
    expect(markup).toContain('aria-labelledby="tab-chung"');
  });

  it("moves by the arrows among tabs that each have an id of the app's, in a list that has one", async () => {
    expect.assertions(2);

    const user = setupUser();
    await draw(<Held>{named()}</Held>);
    await user.tab();

    await user.keyboard("{ArrowRight}");
    await movedTo("Thành viên");

    expect(tab("Thành viên")).toHaveAttribute("id", "tab-thanh-vien");

    await user.keyboard("{Home}");
    await movedTo("Chung");

    expect(tab("Chung")).toHaveAttribute("id", "tab-chung");
  });

  it("forgets the id that an app no longer gives a panel, and has its tab say so at once", async () => {
    expect.assertions(2);

    const { rerender } = await drawn(
      <Tabs onValueChange={vi.fn<OnValueChange>()} value="chung">
        <TabList label="Cài đặt giọng đọc">
          <Tab value="chung">Chung</Tab>
        </TabList>
        <TabPanel id="phan-chung" value="chung">
          Tên của giọng đọc
        </TabPanel>
      </Tabs>,
    );
    rerender(
      <Tabs onValueChange={vi.fn<OnValueChange>()} value="chung">
        <TabList label="Cài đặt giọng đọc">
          <Tab value="chung">Chung</Tab>
        </TabList>
        <TabPanel value="chung">Tên của giọng đọc</TabPanel>
      </Tabs>,
    );
    const panel = screen.getByRole("tabpanel", { name: "Chung" });

    expect(panel.id).not.toBe("phan-chung");
    expect(tab("Chung")).toHaveAttribute("aria-controls", panel.id);
  });
});
