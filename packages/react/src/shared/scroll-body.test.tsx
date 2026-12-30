import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { scrollsUnreached, tabStopsOf } from "@lynstack/gom-core/scroll";
import { createRef } from "react";

import { ScrollBody } from "./scroll-body.tsx";

/** Whether an element that scrolls and holds `markup` must take the focus itself. */
function unreached(markup: string): boolean {
  const { body } = new DOMParser().parseFromString(markup, "text/html");
  return scrollsUnreached({
    clientHeight: 200,
    querySelectorAll: (selectors: string) => body.querySelectorAll(selectors),
    scrollHeight: 300,
  });
}

describe(scrollsUnreached, () => {
  it.each([
    ["a link", '<a href="/trang">Trang</a>'],
    ["a button", "<button>Lưu</button>"],
    ["a field", '<input type="text">'],
    ["a checkbox", '<input type="checkbox">'],
    ["a select", "<select><option>Một</option></select>"],
    ["a text area", "<textarea></textarea>"],
    ["the summary of details", "<details><summary>Thêm</summary>Chữ</details>"],
    ["a frame", '<iframe title="Khung"></iframe>'],
    ["a sound with its controls", "<audio controls></audio>"],
    ["a film with its controls", "<video controls></video>"],
    ["what a person edits", "<div contenteditable>Chữ</div>"],
    [
      "what a person edits as plain text",
      '<div contenteditable="plaintext-only">Chữ</div>',
    ],
    ["what a tabindex puts in the order", '<div tabindex="0">Chữ</div>'],
    ["a control deep inside", "<section><p><button>Lưu</button></p></section>"],
    [
      "a control beside one that is hidden",
      "<button hidden>Ẩn</button><button>Lưu</button>",
    ],
  ])(
    "is false of an element that holds %s, which the focus reaches",
    (_what, markup) => {
      expect(unreached(markup)).toBe(false);
    },
  );

  it.each([
    ["text alone", "<p>Chữ</p>"],
    ["a field that is hidden by its type", '<input type="hidden" name="ma">'],
    [
      "a field that is hidden by its type, in capitals",
      '<input type="HIDDEN" name="ma">',
    ],
    [
      "a button that a tabindex takes out of the order",
      '<button tabindex="-1">Đóng</button>',
    ],
    [
      "a link that a tabindex takes out of the order",
      '<a href="/trang" tabindex="-1">Trang</a>',
    ],
    ["what any tabindex under zero takes out", '<div tabindex="-2">Chữ</div>'],
    ["a button that is disabled", "<button disabled>Lưu</button>"],
    [
      "a button of a group that is disabled",
      "<fieldset disabled><button>Lưu</button></fieldset>",
    ],
    ["a button that is hidden", "<button hidden>Lưu</button>"],
    [
      "a button of a part that is hidden",
      "<div hidden><p><button>Lưu</button></p></div>",
    ],
    [
      "a button of a part that is inert",
      "<div inert><p><button>Lưu</button></p></div>",
    ],
    ["a button that is inert", "<button inert>Lưu</button>"],
    ["a link with no address", "<a>Trang</a>"],
    ["what a person may not edit", '<div contenteditable="false">Chữ</div>'],
    [
      "what a person may not edit, in capitals",
      '<div contenteditable="FALSE">Chữ</div>',
    ],
    ["a summary outside details", "<summary>Thêm</summary>"],
    ["a sound without controls", "<audio></audio>"],
  ])(
    "is true of an element that holds %s, which takes no focus by Tab",
    (_what, markup) => {
      expect(unreached(markup)).toBe(true);
    },
  );
});

/** The text, or the value, of what Tab stops at in `markup`, in its order. */
function stopsIn(markup: string): readonly string[] {
  const { body } = new DOMParser().parseFromString(markup, "text/html");
  return tabStopsOf(document.importNode(body, true)).map((stop: Element) =>
    stop instanceof HTMLInputElement ? stop.value : (stop.textContent ?? ""),
  );
}

describe(tabStopsOf, () => {
  it("names what takes the focus by Tab, in the order of the page, and nothing else", () => {
    expect(
      stopsIn(
        '<button>Một</button><p>Chữ</p><button disabled>Tắt</button><a href="/trang">Hai</a><button tabindex="-1">Bỏ</button><div hidden><button>Ẩn</button></div>',
      ),
    ).toStrictEqual(["Một", "Hai"]);
  });

  it("stops once at a group of radio buttons: at the one that is chosen", () => {
    expect(
      stopsIn(
        '<input type="radio" name="hạn" value="ngày"><input type="radio" name="hạn" value="tuần" checked><button>Lưu</button>',
      ),
    ).toStrictEqual(["tuần", "Lưu"]);
  });

  it("stops at the first of a group of which none is chosen, and at a radio button of no group", () => {
    expect(
      stopsIn(
        '<input type="radio" name="hạn" value="ngày"><input type="radio" name="hạn" value="tuần"><input type="radio" value="lẻ">',
      ),
    ).toStrictEqual(["ngày", "lẻ"]);
  });

  it("tells the groups of two forms apart, though they share a name", () => {
    expect(
      stopsIn(
        '<form><input type="radio" name="hạn" value="ngày" checked></form><form><input type="radio" name="hạn" value="tuần"></form>',
      ),
    ).toStrictEqual(["ngày", "tuần"]);
  });
});

/** Makes every element taller inside than outside, as one that scrolls is: jsdom lays nothing out. */
function scroll(): void {
  vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(300);
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(200);
}

/** Says that `body` is 100 px tall and holds `held` px. */
function measured(body: Element, held: number): void {
  Object.defineProperty(body, "clientHeight", {
    configurable: true,
    value: 100,
  });
  Object.defineProperty(body, "scrollHeight", {
    configurable: true,
    value: held,
  });
}

/** Waits until `body` takes the focus by Tab, or no longer does. */
async function reached(body: Element, takes: boolean): Promise<void> {
  await waitFor(() => {
    if (body.hasAttribute("tabindex") !== takes) {
      throw new Error(
        `Still waiting until the body ${takes ? "takes" : "gives up"} the focus.`,
      );
    }
  });
}

describe(ScrollBody, () => {
  it("takes the focus by Tab when it scrolls and holds only a field that is hidden", () => {
    scroll();
    render(
      <ScrollBody className="">
        <p>Điều khoản</p>
        <input name="ma" type="hidden" />
      </ScrollBody>,
    );

    expect(screen.getByText("Điều khoản").parentElement).toHaveAttribute(
      "tabindex",
      "0",
    );
  });

  it("takes none when it holds a button, which the focus reaches", () => {
    scroll();
    render(
      <ScrollBody className="">
        <p>Điều khoản</p>
        <button type="button">Đồng ý</button>
      </ScrollBody>,
    );

    expect(screen.getByText("Điều khoản").parentElement).not.toHaveAttribute(
      "tabindex",
    );
  });

  it("takes none when it holds all its content", () => {
    render(
      <ScrollBody className="">
        <p>Điều khoản</p>
      </ScrollBody>,
    );

    expect(screen.getByText("Điều khoản").parentElement).not.toHaveAttribute(
      "tabindex",
    );
  });

  it("takes the focus by Tab once what it holds, drawn by another, is taller than it, and gives it up while that holds a control the focus reaches", async () => {
    expect.assertions(4);

    render(<ScrollBody className="thân">Nội dung</ScrollBody>);
    const body = screen.getByText("Nội dung");

    measured(body, 300);
    body.append(document.createElement("p"));
    await reached(body, true);

    expect(body).toHaveAttribute("tabindex", "0");

    body.append(document.createElement("button"));
    await reached(body, false);

    expect(body).not.toHaveAttribute("tabindex");

    body.querySelector("button")?.setAttribute("disabled", "");
    await reached(body, true);
    body.querySelector("button")?.removeAttribute("disabled");
    await reached(body, false);
    body.querySelector("button")?.setAttribute("hidden", "");
    await reached(body, true);

    expect(body).toHaveAttribute("tabindex", "0");

    measured(body, 100);
    body.querySelector("p")?.remove();
    await reached(body, false);

    expect(body).not.toHaveAttribute("tabindex");
  });

  it("takes the focus again when the words of what it holds change", async () => {
    expect.assertions(1);

    render(<ScrollBody className="thân">Nội dung</ScrollBody>);
    const body = screen.getByText("Nội dung");
    const words = document.createTextNode("Ngắn");
    body.append(words);
    await reached(body, false);

    measured(body, 300);
    words.data = "Dài hơn nhiều";
    await reached(body, true);

    expect(body).toHaveAttribute("tabindex", "0");
  });

  it("is a region with the name it is given while it takes the focus, and only then", async () => {
    expect.assertions(4);

    render(
      <ScrollBody
        app={{ "data-testid": "thân" }}
        className="thân"
        namedBy="ten"
        part="root"
      >
        <p id="ten">Chi phí</p>
      </ScrollBody>,
    );
    const body = screen.getByTestId("thân");

    expect(body).toHaveAttribute("data-part", "root");
    expect(body).not.toHaveAttribute("role");

    measured(body, 300);
    body.append(document.createElement("p"));
    await reached(body, true);

    expect(screen.getByRole("region", { name: "Chi phí" })).toBe(body);

    measured(body, 100);
    body.append(document.createElement("p"));
    await reached(body, false);

    expect(
      ["role", "aria-labelledby"].filter((name: string) =>
        body.hasAttribute(name),
      ),
    ).toStrictEqual([]);
  });

  it("hands the app's ref, id and data attributes to its element, which keeps its own name", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ScrollBody
        app={{ "data-part": "của-app", "data-testid": "thân" }}
        bodyRef={ref}
        className="thân"
        id="than"
      >
        Nội dung
      </ScrollBody>,
    );
    const body = screen.getByText("Nội dung");

    expect(ref.current).toBe(body);
    expect(body).toHaveAttribute("id", "than");
    expect(body).toHaveAttribute("data-testid", "thân");
    expect(body).toHaveAttribute("data-part", "body");
  });
});
