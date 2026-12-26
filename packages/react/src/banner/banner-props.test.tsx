import type {
  BannerBaseProps,
  BannerCloseProps,
  BannerProps,
} from "@lynstack/gom-react/banner";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";
import { createElement } from "react";

type OnClose = () => void;

/** An app's own component that takes the props of a Banner and hands them on whole. */
function Notice(props: BannerProps): ReactNode {
  return createElement(Banner, props);
}

/** What an app draws from the props of a Banner without the rule of its button: a banner that is never closed. */
function standing(props: BannerBaseProps): ReactNode {
  return (
    <Banner id={props.id} title={props.title} variant={props.variant}>
      {props.children}
    </Banner>
  );
}

describe("the props of a Banner", () => {
  it("are taken without the rule of its button by what never closes", () => {
    render(standing({ children: "Đã lưu", id: "da-luu", title: "Xong" }));

    expect(screen.getByText("Xong")).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("hold the rule of its button by its own name: both or neither", () => {
    const both: BannerCloseProps = {
      closeLabel: "Đóng",
      onClose: vi.fn<OnClose>(),
    };
    const neither: BannerCloseProps = {};
    // @ts-expect-error A button that closes has a name.
    const unnamed: BannerCloseProps = { onClose: vi.fn<OnClose>() };

    const closed: BannerProps = { ...both, children: "Đã lưu" };

    render(createElement(Banner, closed));

    expect(screen.getByRole("button", { name: "Đóng" })).toBeVisible();
    expect([neither, unnamed]).toHaveLength(2);
  });

  it("are handed on whole by a component that takes them, with the button that closes", () => {
    render(
      <Notice closeLabel="Đóng" onClose={vi.fn<OnClose>()}>
        Đã lưu
      </Notice>,
    );

    expect(screen.getByRole("button", { name: "Đóng" })).toBeVisible();
  });

  it("are handed on whole by a component that takes them, with no button", () => {
    render(<Notice>Đã lưu</Notice>);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("do not compile with one of onClose and closeLabel alone, in the banner or in what hands them on", () => {
    const unnamed = [
      // @ts-expect-error A button that closes has a name.
      <Banner key="banner" onClose={vi.fn<OnClose>()}>
        Đã lưu
      </Banner>,
      // @ts-expect-error A button that closes has a name.
      <Notice key="notice" onClose={vi.fn<OnClose>()}>
        Đã lưu
      </Notice>,
    ];
    const idle = [
      // @ts-expect-error A name is for a button that closes.
      <Banner closeLabel="Đóng" key="banner">
        Đã lưu
      </Banner>,
      // @ts-expect-error A name is for a button that closes.
      <Notice closeLabel="Đóng" key="notice">
        Đã lưu
      </Notice>,
    ];

    expect([...unnamed, ...idle]).toHaveLength(4);
  });
});
