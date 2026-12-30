import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { setupUser } from "@gom/vitest-config/user";

import { Banner, bannerRecipe } from "./banner.entry.ts";
import type { BannerLayout, BannerVariant } from "./banner.entry.ts";
import { READY_AFTER_MS, said } from "#src/shared/said.ts";
import { Button } from "#src/button/button.entry.ts";
import type { Politeness } from "#src/announce/announce.entry.ts";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnClose = () => void;

// Its colors, its sizes, where the action stands by the banner's own
// width, the ring and 44 px on a coarse pointer are tested in a browser
// (`apps/site/browser/banner.test.ts`): jsdom lays nothing out.

/** The part `name` of the banner in the page, by the name it carries. */
function part(name: string): Element | null {
  return document.querySelector(`[data-part="${name}"]`);
}

/** The announcer's regions in the page. */
function regions(): readonly Element[] {
  return [...document.querySelectorAll("[data-gom-announcer]")];
}

/** A banner that is announced, with a title and a message. */
function failed(message: string, announce?: Politeness): ReactNode {
  return (
    <Banner announce={announce} title="Không lưu được" variant="destructive">
      {message}
    </Banner>
  );
}

/** A page where a person types, over which a banner appears once a save has `failed`. */
function typing(hasFailed: boolean): ReactNode {
  return (
    <>
      {hasFailed && failed("Mất kết nối.", "assertive")}
      <input aria-label="Ghi chú" />
    </>
  );
}

/** What the server draws of `drawn`, in the page, as a browser holds it before React takes it over. */
function fromServer(drawn: ReactNode): HTMLElement {
  const container = document.createElement("div");
  container.innerHTML = renderToString(drawn);
  document.body.append(container);
  return container;
}

describe("a Banner", () => {
  it("is a div with no role and no live region of its own", () => {
    render(<Banner>Bạn đang xem bản của ngày 12 tháng 3.</Banner>);

    const root = part("root");

    expect(root?.tagName).toBe("DIV");
    expect(root).not.toHaveAttribute("role");
    expect(root).not.toHaveAttribute("aria-live");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("carries each part by its name, in the classes of its recipe", () => {
    render(
      <Banner
        actions={<Button>Thử lại</Button>}
        closeLabel="Đóng"
        onClose={vi.fn<OnClose>()}
        title="Không lưu được"
      >
        Mất kết nối với máy chủ.
      </Banner>,
    );

    expect(unnamedParts(bannerRecipe())).toStrictEqual([]);
  });

  it.each<[BannerVariant, BannerLayout]>([
    ["neutral", "box"],
    ["success", "box"],
    ["warning", "box"],
    ["destructive", "box"],
    ["neutral", "strip"],
    ["success", "strip"],
    ["warning", "strip"],
    ["destructive", "strip"],
  ])(
    "that is %s, as a %s, wears exactly the classes of its recipe, with the app's own after them",
    (variant: BannerVariant, layout: BannerLayout) => {
      render(
        <Banner className="mb-4" layout={layout} variant={variant}>
          Ấn bản đã lưu
        </Banner>,
      );
      const classNames = bannerRecipe({
        classNames: { root: "mb-4" },
        layout,
        variant,
      });

      expect(part("root")).toHaveAttribute("class", classNames.root);
      expect(part("indicator")).toHaveAttribute("class", classNames.indicator);
    },
  );

  it("tells its recipe the width of the page's column that the app gives, and wears no style without one", () => {
    const { rerender } = render(
      <Banner column="var(--container-page)" layout="strip">
        Ấn bản đã lưu
      </Banner>,
    );

    expect(part("root")).toHaveAttribute(
      "style",
      "--banner-column: var(--container-page);",
    );

    rerender(<Banner layout="strip">Ấn bản đã lưu</Banner>);

    expect(part("root")).toHaveStyle({ "--banner-column": "" });
  });

  it("hands the app's ref its root, which wears the app's id", () => {
    const root = createRef<HTMLDivElement>();
    render(
      <Banner id="mat-ket-noi" ref={root}>
        Mất kết nối với máy chủ.
      </Banner>,
    );

    expect(root.current).toBe(part("root"));
    expect(root.current).toHaveAttribute("id", "mat-ket-noi");
  });

  it("has no id when the app gives none", () => {
    render(<Banner>Mất kết nối với máy chủ.</Banner>);

    expect(part("root")).not.toHaveAttribute("id");
  });

  it("wears the app's data attributes on its root, which never take the place of its own, and no other attribute of the app", () => {
    render(
      <Banner aria-label="Lỗi" data-part="x" data-testid="mất-kết-nối">
        Mất kết nối với máy chủ.
      </Banner>,
    );

    expect(part("root")).toHaveAttribute("data-testid", "mất-kết-nối");
    expect(part("root")).toHaveTextContent("Mất kết nối với máy chủ.");
    expect(part("root")).not.toHaveAttribute("aria-label");
    expect(document.querySelectorAll("[data-part='x']")).toHaveLength(0);
  });

  it("is a neutral box when it is told neither", () => {
    render(<Banner>Ấn bản đã lưu</Banner>);

    expect(part("root")).toHaveAttribute("class", bannerRecipe().root);
    expect(part("indicator")?.firstElementChild).toHaveAttribute(
      "data-sign",
      "neutral",
    );
  });
});

describe("the sign of a Banner", () => {
  it.each<[BannerVariant]>([
    ["neutral"],
    ["success"],
    ["warning"],
    ["destructive"],
  ])(
    "that is %s is a shape of its own, 20 px, hidden from screen readers",
    (variant: BannerVariant) => {
      render(<Banner variant={variant}>Ấn bản đã lưu</Banner>);

      const sign = part("indicator")?.firstElementChild;

      expect(part("indicator")).toHaveAttribute("aria-hidden", "true");
      expect(part("indicator")?.tagName).toBe("SPAN");
      expect(sign).toHaveAttribute("data-sign", variant);
      expect(sign).toHaveAttribute("width", "20");
      expect(sign).toHaveAttribute("height", "20");
    },
  );

  it("differs for each variant, so that color is not the only sign", () => {
    const shapes = (
      ["neutral", "success", "warning", "destructive"] as const
    ).map((variant: BannerVariant) => {
      const { unmount } = render(
        <Banner variant={variant}>Ấn bản đã lưu</Banner>,
      );
      const shape = part("indicator")?.innerHTML;
      unmount();
      return shape;
    });

    expect(new Set(shapes).size).toBe(4);
  });

  it("gives its place to the app's own icon, which is hidden from screen readers too", () => {
    render(
      <Banner icon={<svg data-icon="khoa" />} variant="warning">
        Ghi chú đã mã hóa
      </Banner>,
    );

    const indicator = part("indicator");

    expect(indicator).toHaveAttribute("aria-hidden", "true");
    expect(indicator?.childElementCount).toBe(1);
    expect(indicator?.firstElementChild).toHaveAttribute("data-icon", "khoa");
    expect(document.querySelector("[data-sign]")).toBeNull();
  });
});

describe("the words of a Banner", () => {
  it("are its title, a paragraph and no heading, then its message", () => {
    render(<Banner title="Liên kết sắp hết hạn">Còn 2 ngày nữa.</Banner>);

    const words = document.querySelectorAll("[data-part='words'] > *");

    expect(part("title")?.tagName).toBe("P");
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect([...words].map((child: Element) => child.textContent)).toStrictEqual(
      ["Liên kết sắp hết hạn", "Còn 2 ngày nữa."],
    );
  });

  it("are its message alone when it has no title", () => {
    render(<Banner>Còn 2 ngày nữa.</Banner>);

    expect(part("title")).toBeNull();
    expect(part("words")?.childElementCount).toBe(1);
    expect(part("message")).toHaveTextContent("Còn 2 ngày nữa.");
  });

  it.each([[false], [""], [undefined]])(
    "have no title when the app gives %o, as a condition that does not hold does",
    (title: ReactNode) => {
      render(<Banner title={title}>Còn 2 ngày nữa.</Banner>);

      expect(part("title")).toBeNull();
      expect(part("words")?.childElementCount).toBe(1);
    },
  );

  it("hold a link that the message has", () => {
    render(
      <Banner>
        Còn 2 ngày nữa. <a href="/gia-han">Gia hạn</a>
      </Banner>,
    );

    expect(part("message")).toContainElement(
      screen.getByRole("link", { name: "Gia hạn" }),
    );
  });
});

describe("the action of a Banner", () => {
  it("stands in its own part, in the body and outside the words", () => {
    render(<Banner actions={<Button>Thử lại</Button>}>Không lưu được.</Banner>);

    const action = screen.getByRole("button", { name: "Thử lại" });

    expect(part("action")).toContainElement(action);
    expect(part("body")).toContainElement(action);
    expect(part("words")).not.toContainElement(action);
  });

  it("holds several in the one part, in the order the app gives them, which Tab follows before the button that closes", async () => {
    expect.assertions(3);

    const user = setupUser();
    render(
      <Banner
        actions={
          <>
            <Button>Thử lại</Button>
            <Button>Sao chép</Button>
          </>
        }
        closeLabel="Đóng"
        onClose={vi.fn<OnClose>()}
      >
        Không gộp được.
      </Banner>,
    );

    expect(
      [...document.querySelectorAll("[data-part='action'] button")].map(
        (button: Element) => button.textContent,
      ),
    ).toStrictEqual(["Thử lại", "Sao chép"]);

    await user.tab();
    await user.tab();

    expect(screen.getByRole("button", { name: "Sao chép" })).toHaveFocus();

    await user.tab();

    expect(screen.getByRole("button", { name: "Đóng" })).toHaveFocus();
  });

  it("has no part when the banner has none", () => {
    render(<Banner>Không lưu được.</Banner>);

    expect(part("action")).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it.each([[false], [""], [undefined]])(
    "has no part when the app gives %o, as a condition that does not hold does",
    (actions: ReactNode) => {
      render(<Banner actions={actions}>Không lưu được.</Banner>);

      expect(part("action")).toBeNull();
      expect(part("body")?.childElementCount).toBe(1);
    },
  );

  it("takes the focus before the button that closes, and the banner itself takes none", async () => {
    expect.assertions(4);

    const user = setupUser();
    render(
      <Banner
        actions={<Button>Thử lại</Button>}
        closeLabel="Đóng"
        onClose={vi.fn<OnClose>()}
      >
        Không lưu được.
      </Banner>,
    );

    expect(document.body).toHaveFocus();

    await user.tab();

    expect(screen.getByRole("button", { name: "Thử lại" })).toHaveFocus();

    await user.tab();

    expect(screen.getByRole("button", { name: "Đóng" })).toHaveFocus();

    await user.tab();

    expect(document.body).toHaveFocus();
  });
});

describe("the button that closes a Banner", () => {
  it("is a button named by closeLabel, which holds the cross and submits no form", () => {
    render(
      <Banner closeLabel="Đóng thông báo" onClose={vi.fn<OnClose>()}>
        Đã lưu.
      </Banner>,
    );

    const close = screen.getByRole("button", { name: "Đóng thông báo" });

    expect(close).toBe(part("close-trigger"));
    expect(close).toHaveAttribute("type", "button");
    expect(close.firstElementChild).toBe(part("icon"));
    expect(part("icon")).toHaveAttribute("aria-hidden", "true");
  });

  it("is not there when the banner has no onClose", () => {
    render(<Banner>Đã lưu.</Banner>);

    expect(part("close-trigger")).toBeNull();
  });

  it("calls onClose once for a press, and leaves the banner in the page: the app takes it out", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onClose = vi.fn<OnClose>();
    render(
      <Banner closeLabel="Đóng" onClose={onClose}>
        Đã lưu.
      </Banner>,
    );

    await user.click(screen.getByRole("button", { name: "Đóng" }));

    expect(onClose).toHaveBeenCalledExactlyOnceWith();
    expect(part("root")).toBeInTheDocument();
  });

  it.each([["{Enter}"], [" "]])(
    "calls onClose once for the key %j",
    async (key: string) => {
      expect.assertions(1);

      const user = setupUser();
      const onClose = vi.fn<OnClose>();
      render(
        <Banner closeLabel="Đóng" onClose={onClose}>
          Đã lưu.
        </Banner>,
      );

      await user.tab();
      await user.keyboard(key);

      expect(onClose).toHaveBeenCalledOnce();
    },
  );

  it("is not pressed by Escape: a banner is part of the page", async () => {
    expect.assertions(1);

    const user = setupUser();
    const onClose = vi.fn<OnClose>();
    render(
      <Banner closeLabel="Đóng" onClose={onClose}>
        Đã lưu.
      </Banner>,
    );

    await user.tab();
    await user.keyboard("{Escape}");

    expect(onClose).not.toHaveBeenCalled();
  });
});

describe("a Banner with no announce", () => {
  it("says nothing, and puts no region of the announcer in the page", () => {
    vi.useFakeTimers();
    render(<Banner title="Đã lưu">Mọi thiết bị sẽ thấy bản mới.</Banner>);
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(regions()).toHaveLength(0);
  });
});

describe("a Banner with announce, drawn in the browser", () => {
  it("puts the announcer's regions in the page when it is drawn", () => {
    vi.useFakeTimers();
    render(failed("Mất kết nối.", "assertive"));

    expect(regions()).toHaveLength(2);
  });

  it.each([
    ["assertive", "polite"],
    ["polite", "assertive"],
  ] as const)(
    "says its title, then its message, as one %s line when it appears, and nothing in the %s region",
    (politeness: Politeness, other: Politeness) => {
      vi.useFakeTimers();
      render(failed("Mất kết nối với máy chủ.", politeness));

      expect(said(politeness)).toStrictEqual([]);

      vi.advanceTimersByTime(READY_AFTER_MS);

      expect([said(politeness), said(other)]).toStrictEqual([
        ["Không lưu được Mất kết nối với máy chủ."],
        [],
      ]);
    },
  );

  it("says its words, and not those of its buttons", () => {
    vi.useFakeTimers();
    render(
      <Banner
        actions={<Button>Thử lại</Button>}
        announce="polite"
        closeLabel="Đóng"
        onClose={vi.fn<OnClose>()}
      >
        Không lưu được.
      </Banner>,
    );
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(said("polite")).toStrictEqual(["Không lưu được."]);
  });

  it("says the text of a message that holds markup", () => {
    vi.useFakeTimers();
    render(
      <Banner announce="polite">
        Còn <strong>2 ngày</strong> nữa.
      </Banner>,
    );
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(said("polite")).toStrictEqual(["Còn 2 ngày nữa."]);
  });

  it("does not say them again when it is drawn again with the same words", () => {
    vi.useFakeTimers();
    const { rerender } = render(failed("Mất kết nối.", "assertive"));
    vi.advanceTimersByTime(READY_AFTER_MS);

    rerender(failed("Mất kết nối.", "assertive"));
    rerender(failed("Mất kết nối.", "assertive"));

    expect(said("assertive")).toStrictEqual(["Không lưu được Mất kết nối."]);
  });

  it("says them again when they change, at once: the regions are there by then", () => {
    vi.useFakeTimers();
    const { rerender } = render(failed("Mất kết nối.", "assertive"));
    vi.advanceTimersByTime(READY_AFTER_MS);

    rerender(failed("Máy chủ đang bận.", "assertive"));

    expect(said("assertive")).toStrictEqual([
      "Không lưu được Mất kết nối.",
      "Không lưu được Máy chủ đang bận.",
    ]);
  });

  it("says them when it is given announce after it was drawn without", () => {
    vi.useFakeTimers();
    const { rerender } = render(failed("Mất kết nối."));
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(regions()).toHaveLength(0);

    rerender(failed("Mất kết nối.", "polite"));
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(said("polite")).toStrictEqual(["Không lưu được Mất kết nối."]);
  });

  it("moves no focus when it appears", async () => {
    expect.assertions(2);

    vi.useFakeTimers();
    const user = setupUser();
    const { rerender } = render(typing(false));
    const input = screen.getByRole("textbox", { name: "Ghi chú" });
    await user.type(input, "Ấn");

    rerender(typing(true));
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(said("assertive")).toHaveLength(1);
    expect(input).toHaveFocus();
  });
});

describe("a Banner with announce that the server drew", () => {
  it("says nothing when the browser takes it over, and puts the announcer's regions in the page", () => {
    vi.useFakeTimers();
    const container = fromServer(failed("Mất kết nối.", "assertive"));

    render(failed("Mất kết nối.", "assertive"), { container, hydrate: true });
    vi.advanceTimersByTime(READY_AFTER_MS);

    expect(container).toHaveTextContent("Không lưu đượcMất kết nối.");
    expect([regions().length, said("assertive"), said("polite")]).toStrictEqual(
      [2, [], []],
    );
  });

  it("says its words when they change later", () => {
    vi.useFakeTimers();
    const container = fromServer(failed("Mất kết nối.", "assertive"));
    const { rerender } = render(failed("Mất kết nối.", "assertive"), {
      container,
      hydrate: true,
    });
    vi.advanceTimersByTime(READY_AFTER_MS);

    rerender(failed("Máy chủ đang bận.", "assertive"));

    expect(said("assertive")).toStrictEqual([
      "Không lưu được Máy chủ đang bận.",
    ]);
  });

  it("is drawn by the server with no region of the announcer", () => {
    const markup = renderToString(failed("Mất kết nối.", "assertive"));

    expect(markup).not.toContain("data-gom-announcer");
    expect(markup).not.toContain("aria-live");
    expect(regions()).toHaveLength(0);
  });
});
