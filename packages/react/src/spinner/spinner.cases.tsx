import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SpinnerAlone } from "./examples/alone.tsx";
import { SpinnerBesideAWord } from "./examples/beside-a-word.tsx";
import { SpinnerInABadge } from "./examples/in-a-badge.tsx";
import { SpinnerInAButton } from "./examples/in-a-button.tsx";
import { SpinnerInAnIconButton } from "./examples/in-an-icon-button.tsx";

/** A busy button of each variant, which draws the spinner in each color that a button's word has. */
function onEachFill(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button busy variant="primary">
        <Spinner />
        Đang lưu…
      </Button>
      <Button busy variant="secondary">
        <Spinner />
        Đang kiểm tra…
      </Button>
      <Button busy variant="outline">
        <Spinner />
        Đang xuất tệp…
      </Button>
      <Button busy variant="ghost">
        <Spinner />
        Đang tải lại…
      </Button>
      <Button busy variant="destructive">
        <Spinner />
        Đang xóa…
      </Button>
    </div>
  );
}

const cases: Cases = [
  exampleOf("beside-a-word", <SpinnerBesideAWord />),
  exampleOf("in-a-button", <SpinnerInAButton />),
  exampleOf("in-an-icon-button", <SpinnerInAnIconButton />),
  exampleOf("in-a-badge", <SpinnerInABadge />),
  caseOf(
    "size-sm",
    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Spinner size="sm" />
      Đang kết nối
    </p>,
  ),
  caseOf(
    "size-md",
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner size="md" />
      Đang lưu…
    </p>,
  ),
  caseOf(
    "size-lg",
    <p className="flex items-center gap-2 text-base">
      <Spinner size="lg" />
      Đang kiểm tra thay đổi…
    </p>,
  ),
  caseOf("on-each-fill", onEachFill()),
  caseOf(
    "in-a-banner",
    <Banner
      className="w-full max-w-xl"
      icon={<Spinner size="lg" />}
      title="Đang kết nối lại"
    >
      Những thay đổi của bạn được giữ trên máy này cho đến khi có mạng.
    </Banner>,
  ),
  exampleOf("alone", <SpinnerAlone />),
];

export { cases };
