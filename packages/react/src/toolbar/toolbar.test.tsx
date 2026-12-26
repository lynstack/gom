import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import type { ReactNode } from "react";
import { createRef } from "react";
import { roveFocus } from "@lynstack/gom-core/roving-focus";
import { setupUser } from "@gom/vitest-config/user";

import { Toolbar, ToolbarSeparator, toolbarRecipe } from "./toolbar.entry.ts";
import { Button } from "#src/button/button.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

// How the row looks, where it scrolls, and the way of the arrows where
// the text runs from right to left are tested in a browser
// (`apps/site/browser/toolbar.test.ts`): jsdom lays nothing out.

/** What these tests say of each tool: whether it is in the row, and what it cannot do. */
interface Tools {
  readonly busy?: readonly string[];
  readonly disabled?: readonly string[];
  readonly without?: readonly string[];
}

const NAMES = ["Hoàn tác", "Làm lại", "Chữ đậm", "Chữ nghiêng"] as const;

/** A toolbar of four tools, with a line after the second, between a field and a button of the page. */
function editor(tools: Tools = {}): ReactNode {
  const [undo, redo, bold, italic] = NAMES.map((name: string) =>
    tools.without?.includes(name) === true ? undefined : (
      <Button
        busy={tools.busy?.includes(name)}
        disabled={tools.disabled?.includes(name)}
        key={name}
      >
        {name}
      </Button>
    ),
  );
  return (
    <>
      <input aria-label="Tiêu đề" />
      <Toolbar label="Định dạng">
        {undo}
        {redo}
        <ToolbarSeparator />
        {bold}
        {italic}
      </Toolbar>
      <button type="button">Lưu</button>
    </>
  );
}

/** A ref that is a function, with the role of what it was handed each time: `nothing` for no element. */
function recorded(): {
  readonly handed: readonly string[];
  readonly ref: (row: Element | null) => void;
} {
  const handed: string[] = [];
  return {
    handed,
    ref: (row: Element | null): void => {
      handed.push(row?.getAttribute("role") ?? "nothing");
    },
  };
}

/** The tool named `name`. */
function tool(name: string): HTMLElement {
  return screen.getByRole("button", { name });
}

/** Lets the row hear what changed in it, which a page tells it after the change. */
async function settled(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

describe(Toolbar, () => {
  it("is a toolbar named by its label, which holds its tools and the line between two sets", () => {
    render(editor());

    const row = screen.getByRole("toolbar", { name: "Định dạng" });

    expect(row).toHaveAttribute("aria-label", "Định dạng");
    expect(row).toContainElement(tool("Hoàn tác"));
    expect(row).not.toContainElement(tool("Lưu"));
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
    expect(unnamedParts(toolbarRecipe())).toStrictEqual([]);
  });

  it.each([
    [{}, toolbarRecipe().root],
    [
      { overflow: "scroll" } as const,
      toolbarRecipe({ overflow: "scroll" }).root,
    ],
    [
      { className: "ms-auto", overflow: "wrap" } as const,
      toolbarRecipe({ classNames: { root: "ms-auto" } }).root,
    ],
  ])(
    "with %o wears exactly the classes of its recipe",
    (
      props: {
        readonly className?: string;
        readonly overflow?: "scroll" | "wrap";
      },
      classes: string,
    ) => {
      render(
        <Toolbar
          className={props.className}
          label="Định dạng"
          overflow={props.overflow}
        >
          <Button>Chữ đậm</Button>
        </Toolbar>,
      );

      expect(screen.getByRole("toolbar").className).toBe(classes);
    },
  );

  describe("what the app gives it", () => {
    it("hands its ref the row, and writes the app's id and data attributes on it, under its own", () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <Toolbar
          data-part="của-app"
          data-testid="dinh-dang"
          id="dinh-dang"
          label="Định dạng"
          ref={ref}
        >
          <Button>Chữ đậm</Button>
        </Toolbar>,
      );
      const row = screen.getByRole("toolbar");

      expect(ref.current).toBe(row);
      expect(row).toHaveAttribute("id", "dinh-dang");
      expect(row).toHaveAttribute("data-testid", "dinh-dang");
      expect(row).toHaveAttribute("data-part", "root");
    });

    it("hands a ref that is a function the row once, however often it is drawn, and nothing once the row has left the page", () => {
      const { handed, ref } = recorded();
      const { rerender, unmount } = render(
        <Toolbar label="Định dạng" ref={ref}>
          <Button>Chữ đậm</Button>
        </Toolbar>,
      );
      rerender(
        <Toolbar label="Định dạng văn bản" ref={ref}>
          <Button>Chữ đậm</Button>
        </Toolbar>,
      );

      expect(handed).toStrictEqual(["toolbar"]);

      unmount();

      expect(handed).toStrictEqual(["toolbar", "nothing"]);
    });

    it("keeps its one stop of Tab with a ref of the app's on it", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(
        <Toolbar label="Định dạng" ref={createRef<HTMLDivElement>()}>
          <Button>Chữ đậm</Button>
          <Button>Chữ nghiêng</Button>
        </Toolbar>,
      );

      await user.tab();
      await user.keyboard("{ArrowRight}");

      expect(tool("Chữ nghiêng")).toHaveFocus();
      expect(tool("Chữ đậm")).toHaveAttribute("tabindex", "-1");
    });

    it("hands the ref of a line the line, and writes the app's id and data attributes on it, under its own", () => {
      const ref = createRef<HTMLHRElement>();
      render(
        <Toolbar label="Định dạng">
          <Button>Hoàn tác</Button>
          <ToolbarSeparator
            data-part="của-app"
            data-testid="vach"
            id="vach"
            ref={ref}
          />
          <Button>Chữ đậm</Button>
        </Toolbar>,
      );
      const line = screen.getByRole("separator");

      expect(ref.current).toBe(line);
      expect(line).toHaveAttribute("id", "vach");
      expect(line).toHaveAttribute("data-testid", "vach");
      expect(line).toHaveAttribute("data-part", "separator");
    });
  });

  describe("by Tab", () => {
    it("takes one stop, at its first tool, and the next Tab leaves it", async () => {
      expect.assertions(3);

      const user = setupUser();
      render(editor());

      await user.tab();
      await user.tab();

      expect(tool("Hoàn tác")).toHaveFocus();

      await user.tab();

      expect(tool("Lưu")).toHaveFocus();

      await user.tab({ shift: true });

      expect(tool("Hoàn tác")).toHaveFocus();
    });

    it("is no stop of its own where it scrolls, since Firefox stops Tab at what scrolls, and takes no tabindex where it wraps", () => {
      render(
        <>
          <Toolbar label="Cuộn" overflow="scroll">
            <Button>Lưu</Button>
          </Toolbar>
          <Toolbar label="Xuống dòng">
            <Button>Hủy</Button>
          </Toolbar>
        </>,
      );

      expect(screen.getByRole("toolbar", { name: "Cuộn" })).toHaveAttribute(
        "tabindex",
        "-1",
      );
      expect(
        screen.getByRole("toolbar", { name: "Xuống dòng" }),
      ).not.toHaveAttribute("tabindex");
    });

    it("comes back to the tool that had the focus last", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor());
      await user.tab();
      await user.tab();
      await user.keyboard("{ArrowRight}{ArrowRight}");

      await user.tab();

      expect(tool("Lưu")).toHaveFocus();

      await user.tab({ shift: true });

      expect(tool("Chữ đậm")).toHaveFocus();
    });

    it("comes back to the tool that a pointer pressed", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(editor());
      await user.click(tool("Chữ nghiêng"));
      await user.click(screen.getByRole("textbox", { name: "Tiêu đề" }));

      await user.tab();

      expect(tool("Chữ nghiêng")).toHaveFocus();
    });

    it("stops at its first tool that is not disabled", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(editor({ disabled: ["Hoàn tác"] }));

      await user.tab();
      await user.tab();

      expect(tool("Làm lại")).toHaveFocus();
    });
  });

  describe("by the arrows", () => {
    it("moves the focus to the next tool and to the one before, over the line between two sets", async () => {
      expect.assertions(3);

      const user = setupUser();
      render(editor());
      await user.click(tool("Hoàn tác"));

      await user.keyboard("{ArrowRight}");

      expect(tool("Làm lại")).toHaveFocus();

      await user.keyboard("{ArrowRight}");

      expect(tool("Chữ đậm")).toHaveFocus();

      await user.keyboard("{ArrowLeft}");

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("goes around the ends of the row", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor());
      await user.click(tool("Hoàn tác"));

      await user.keyboard("{ArrowLeft}");

      expect(tool("Chữ nghiêng")).toHaveFocus();

      await user.keyboard("{ArrowRight}");

      expect(tool("Hoàn tác")).toHaveFocus();
    });

    it("moves to the first by Home and to the last by End", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor());
      await user.click(tool("Làm lại"));

      await user.keyboard("{End}");

      expect(tool("Chữ nghiêng")).toHaveFocus();

      await user.keyboard("{Home}");

      expect(tool("Hoàn tác")).toHaveFocus();
    });

    it("passes a tool that is disabled, and reaches one that is busy", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor({ busy: ["Chữ đậm"], disabled: ["Làm lại"] }));
      await user.click(tool("Hoàn tác"));

      await user.keyboard("{ArrowRight}");

      expect(tool("Chữ đậm")).toHaveFocus();

      await user.keyboard("{End}{ArrowRight}{ArrowRight}");

      expect(tool("Chữ đậm")).toHaveFocus();
    });

    it("leaves a key pressed with Shift, Control, Alt or Meta to the page, and the arrows up and down", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(editor());
      await user.click(tool("Làm lại"));

      await user.keyboard(
        "{Shift>}{ArrowRight}{/Shift}{Control>}{ArrowRight}{/Control}{Alt>}{End}{/Alt}{Meta>}{Home}{/Meta}{ArrowDown}{ArrowUp}",
      );

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("moves nothing from what is no tool of its own: a field of the page", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(editor());
      const field = screen.getByRole("textbox", { name: "Tiêu đề" });
      await user.click(field);

      await user.keyboard("{ArrowRight}{End}");

      expect(field).toHaveFocus();
    });

    it("keeps a key that moves the focus from the page, which would scroll by it, and leaves it any other", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor());
      await user.click(tool("Làm lại"));

      // What dispatches a key says whether the page may still act on it.
      expect(fireEvent.keyDown(tool("Làm lại"), { key: "ArrowRight" })).toBe(
        false,
      );
      expect(fireEvent.keyDown(tool("Làm lại"), { key: "ArrowDown" })).toBe(
        true,
      );
    });

    it("reaches a link as it does a button", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(
        <Toolbar label="Bản thu">
          <Button>Sao chép</Button>
          <a href="/huong-dan">Hướng dẫn</a>
          <Button>Xóa</Button>
        </Toolbar>,
      );
      await user.click(tool("Sao chép"));

      await user.keyboard("{ArrowRight}");

      expect(screen.getByRole("link", { name: "Hướng dẫn" })).toHaveFocus();
    });
  });

  describe("as its tools change", () => {
    it("hands the focus of a tool that is disabled while it has it to the next that can take it", async () => {
      expect.assertions(2);

      const user = setupUser();
      const { rerender } = render(editor());
      await user.click(tool("Hoàn tác"));

      rerender(editor({ disabled: ["Hoàn tác"] }));
      await settled();

      expect(tool("Làm lại")).toHaveFocus();

      await user.keyboard("{ArrowLeft}");

      expect(tool("Chữ nghiêng")).toHaveFocus();
    });

    it("hands it to the one before when none after can take it", async () => {
      expect.assertions(1);

      const user = setupUser();
      const { rerender } = render(editor({ disabled: ["Chữ nghiêng"] }));
      await user.click(tool("Chữ đậm"));

      rerender(editor({ disabled: ["Chữ đậm", "Chữ nghiêng"] }));
      await settled();

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("hands on the focus of a tool that leaves the row", async () => {
      expect.assertions(1);

      const user = setupUser();
      const { rerender } = render(editor());
      await user.click(tool("Làm lại"));

      rerender(editor({ without: ["Làm lại"] }));
      await settled();

      expect(tool("Hoàn tác")).toHaveFocus();
    });

    it("takes no focus that is elsewhere when the tool Tab would stop at is disabled, and stops at another", async () => {
      expect.assertions(2);

      const user = setupUser();
      const { rerender } = render(editor());
      await user.click(tool("Hoàn tác"));
      const field = screen.getByRole("textbox", { name: "Tiêu đề" });
      await user.click(field);

      rerender(editor({ disabled: ["Hoàn tác"] }));
      await settled();

      expect(field).toHaveFocus();

      await user.tab();

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("leaves the focus where the app put it, when the app disables the tool that had it and moves the focus on in one turn", async () => {
      expect.assertions(2);

      const user = setupUser();
      render(editor());
      const field = screen.getByRole("textbox", { name: "Tiêu đề" });
      await user.click(tool("Hoàn tác"));

      act(() => {
        tool("Hoàn tác").setAttribute("disabled", "");
        field.focus();
      });
      await settled();

      expect(field).toHaveFocus();
      expect(tool("Làm lại")).toHaveAttribute("tabindex", "0");
    });

    it("hands on the focus that a browser takes from a tool as it is disabled", async () => {
      expect.assertions(1);

      const user = setupUser();
      render(editor());
      await user.click(tool("Hoàn tác"));

      act(() => {
        tool("Hoàn tác").setAttribute("disabled", "");
        tool("Hoàn tác").blur();
      });
      await settled();

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("takes in a tool that comes later, which Tab does not stop at", async () => {
      expect.assertions(2);

      const user = setupUser();
      const { rerender } = render(editor({ without: ["Làm lại"] }));
      await user.tab();
      await user.tab();

      rerender(editor());
      await settled();
      await user.tab();

      expect(tool("Lưu")).toHaveFocus();

      await user.tab({ shift: true });
      await user.keyboard("{ArrowRight}");

      expect(tool("Làm lại")).toHaveFocus();
    });

    it("stops at the tool that had the focus last again, once it is no longer disabled", async () => {
      expect.assertions(3);

      const user = setupUser();
      const { rerender } = render(editor());
      await user.click(tool("Chữ nghiêng"));
      await user.click(screen.getByRole("textbox", { name: "Tiêu đề" }));

      expect(tool("Chữ nghiêng")).toHaveAttribute("tabindex", "0");

      rerender(editor({ disabled: ["Chữ nghiêng"] }));
      await settled();

      expect(tool("Hoàn tác")).toHaveAttribute("tabindex", "0");

      rerender(editor());
      await settled();
      await user.tab();

      expect(tool("Chữ nghiêng")).toHaveFocus();
    });
  });
});

/** A row of three buttons in the page, as no component drew it, until the test ends. */
function plainRow(): HTMLElement {
  const row = document.createElement("div");
  for (const name of ["Một", "Hai", "Ba"]) {
    const button = document.createElement("button");
    button.textContent = name;
    row.append(button);
  }
  document.body.append(row);
  onTestFinished(() => {
    row.remove();
  });
  return row;
}

/** Makes `row` one stop of Tab until the test ends, or until it calls what this returns. */
function rove(row: Element): () => void {
  const release = roveFocus(row);
  onTestFinished(release);
  return release;
}

/** The `tabindex` of each tool of `row`, in its order: `none` for one that has none. */
function stopsOf(row: Element): readonly string[] {
  return [...row.children].map(
    (button: Element) => button.getAttribute("tabindex") ?? "none",
  );
}

/**
 * Lets the page say what is drawn until the test ends, as a browser does
 * and jsdom cannot: everything but what the test puts in the set that
 * this returns.
 */
function layOut(): Set<Element> {
  const hidden = new Set<Element>();
  Object.defineProperty(Element.prototype, "checkVisibility", {
    configurable: true,
    value(this: Element): boolean {
      return !hidden.has(this);
    },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(Element.prototype, "checkVisibility");
  });
  return hidden;
}

/**
 * Gives every element one box until the test ends, and `hidden` none, as
 * a browser lays a page out: jsdom gives none to any.
 */
function boxAllBut(hidden: Element | null): void {
  const one = Object.assign([new DOMRect()], {
    item: (): DOMRect => new DOMRect(),
  });
  const none = Object.assign([], { item: (): DOMRect => new DOMRect() });
  vi.spyOn(Element.prototype, "getClientRects").mockImplementation(
    function boxesOf(this: Element): DOMRectList {
      return this === hidden ? none : one;
    },
  );
}

/** What stands in for the watch on the boxes of a row, which jsdom never calls. */
interface Boxes {
  /** Says that the box of `tool` changed, as a browser does to what watches it. */
  readonly changed: (tool: Element) => void;
  /** The elements whose boxes are watched. */
  readonly watched: ReadonlySet<Element>;
}

/** Puts a watch that the test calls in the place of the browser's `ResizeObserver`, until the test ends. */
function fakeBoxes(): Boxes {
  const watched = new Set<Element>();
  const told: (() => void)[] = [];
  // The page makes one with `new`, which takes what a function returns.
  function watch(tell: () => void): object {
    told.push(tell);
    return {
      disconnect: (): void => {
        watched.clear();
      },
      observe: (one: Element): void => {
        watched.add(one);
      },
      unobserve: (one: Element): void => {
        watched.delete(one);
      },
    };
  }
  vi.stubGlobal("ResizeObserver", watch);
  return {
    changed: (one: Element): void => {
      for (const tell of told.filter(() => watched.has(one))) {
        tell();
      }
    },
    watched,
  };
}

/** Takes the browser's `ResizeObserver` out of the page until the test ends, as a page that no browser draws may have none. */
function withoutBoxes(): void {
  const watch = globalThis.ResizeObserver;
  Reflect.deleteProperty(globalThis, "ResizeObserver");
  onTestFinished(() => {
    globalThis.ResizeObserver = watch;
  });
}

describe(roveFocus, () => {
  it("gives the first tool of a row the one stop of Tab", () => {
    const row = plainRow();

    rove(row);

    expect(stopsOf(row)).toStrictEqual(["0", "-1", "-1"]);
  });

  it("lets the focus leave a tool a turn before the next takes it, as it does by Tab", async () => {
    expect.assertions(1);

    const user = setupUser();
    const row = plainRow();
    rove(row);
    await user.click(tool("Một"));
    const heard: string[] = [];
    row.addEventListener("focusout", () => {
      heard.push("left");
      queueMicrotask(() => {
        heard.push("a turn later");
      });
    });
    row.addEventListener("focusin", () => {
      heard.push("took");
    });

    await user.keyboard("{ArrowRight}");

    expect(heard).toStrictEqual(["left", "a turn later", "took"]);
  });

  it("takes all of it back: each tool is a stop of Tab again, and the arrows move nothing", async () => {
    expect.assertions(2);

    const user = setupUser();
    const row = plainRow();
    const release = rove(row);

    release();
    await user.click(tool("Một"));
    await user.keyboard("{ArrowRight}");

    expect(stopsOf(row)).toStrictEqual(["none", "none", "none"]);
    expect(tool("Một")).toHaveFocus();
  });

  it("gives each tool back the tabindex that the app wrote on it", () => {
    const row = plainRow();
    tool("Hai").setAttribute("tabindex", "-1");
    tool("Ba").setAttribute("tabindex", "0");

    const release = rove(row);

    expect(stopsOf(row)).toStrictEqual(["0", "-1", "-1"]);

    release();

    expect(stopsOf(row)).toStrictEqual(["none", "-1", "0"]);
  });

  it("gives a tool that leaves the row back as the app wrote it", async () => {
    expect.assertions(2);

    const row = plainRow();
    const [first, second] = [tool("Một"), tool("Hai")];
    second.setAttribute("tabindex", "0");
    rove(row);

    first.remove();
    second.remove();
    await settled();

    expect(first).not.toHaveAttribute("tabindex");
    expect(second).toHaveAttribute("tabindex", "0");
  });

  it("passes a tool that a class hides, and reaches it again once the class has gone", async () => {
    expect.assertions(3);

    const user = setupUser();
    const hidden = layOut();
    const row = plainRow();
    rove(row);

    hidden.add(tool("Một"));
    tool("Một").classList.add("hidden");
    await settled();

    expect(stopsOf(row)).toStrictEqual(["-1", "0", "-1"]);

    await user.tab();
    await user.keyboard("{End}{ArrowRight}");

    expect(tool("Hai")).toHaveFocus();

    hidden.clear();
    tool("Một").classList.remove("hidden");
    await settled();
    await user.keyboard("{Home}");

    expect(tool("Một")).toHaveFocus();
  });

  it("hands on the focus of a tool that a class hides while it has it", async () => {
    expect.assertions(1);

    const user = setupUser();
    const hidden = layOut();
    const row = plainRow();
    rove(row);
    await user.click(tool("Hai"));

    hidden.add(tool("Hai"));
    tool("Hai").classList.add("hidden");
    await settled();

    expect(tool("Ba")).toHaveFocus();
  });

  it("follows a tool that a style hides with no change in the row, by its box", () => {
    const hidden = layOut();
    const boxes = fakeBoxes();
    const row = plainRow();
    const release = rove(row);

    expect([...boxes.watched]).toStrictEqual([...row.children]);

    hidden.add(tool("Một"));
    boxes.changed(tool("Một"));

    expect(stopsOf(row)).toStrictEqual(["-1", "0", "-1"]);

    release();

    expect([...boxes.watched]).toStrictEqual([]);
  });

  it("watches the box of a tool that comes later, and no longer that of one that left", async () => {
    expect.assertions(1);

    const boxes = fakeBoxes();
    const row = plainRow();
    rove(row);
    const later = document.createElement("button");

    tool("Một").remove();
    row.append(later);
    await settled();

    expect([...boxes.watched]).toStrictEqual([tool("Hai"), tool("Ba"), later]);
  });

  it("keeps a row where nothing watches a box: a page that no browser draws", () => {
    withoutBoxes();
    const row = plainRow();

    const release = rove(row);

    expect(stopsOf(row)).toStrictEqual(["0", "-1", "-1"]);

    release();

    expect(stopsOf(row)).toStrictEqual(["none", "none", "none"]);
  });

  it("takes a tool with no box as hidden, in a browser that does not say what is drawn", () => {
    const row = plainRow();
    boxAllBut(row.firstElementChild);

    rove(row);

    expect(stopsOf(row)).toStrictEqual(["-1", "0", "-1"]);
  });

  it("takes every tool of a row that is not drawn itself as drawn: none can take the focus, and a page that lays nothing out is such a row", () => {
    const row = plainRow();
    const hidden = layOut();
    hidden.add(row);
    hidden.add(tool("Một"));

    rove(row);

    expect(stopsOf(row)).toStrictEqual(["0", "-1", "-1"]);
  });
});
