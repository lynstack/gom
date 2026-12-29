import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { IconButtonMainAction } from "./examples/main-action.tsx";
import { IconButtonSaving } from "./examples/saving.tsx";
import { IconButtonSizes } from "./examples/sizes.tsx";
import { IconButtonToolbar } from "./examples/toolbar.tsx";
import { IconButtonVariants } from "./examples/variants.tsx";

/** An arrow down to a line, the icon of these cases, at 14, 16 or 20 px. */
function icon(size: "size-3.5" | "size-4" | "size-5" = "size-5"): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

const cases: Cases = [
  exampleOf("variants", <IconButtonVariants />),
  exampleOf("sizes", <IconButtonSizes />),
  exampleOf("toolbar", <IconButtonToolbar />),
  exampleOf("saving", <IconButtonSaving />),
  caseOf(
    "primary",
    <IconButton label="Thêm giọng đọc" variant="primary">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "secondary",
    <IconButton label="Đổi tên" variant="secondary">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "outline",
    <IconButton label="Tải xuống" variant="outline">
      {icon()}
    </IconButton>,
  ),
  caseOf("ghost", <IconButton label="Tùy chọn khác">{icon()}</IconButton>),
  caseOf(
    "destructive",
    <IconButton label="Xóa vĩnh viễn" variant="destructive">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "active",
    <IconButton label="Tiêu đề" variant="active">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "success",
    <IconButton label="Đang đồng bộ" variant="success">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "warning",
    <IconButton label="Mất kết nối" variant="warning">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "xs",
    <IconButton label="Tải bản nhỏ nhất" size="xs" variant="outline">
      {icon("size-3.5")}
    </IconButton>,
  ),
  caseOf(
    "sm",
    <IconButton label="Tải bản nhỏ" size="sm" variant="outline">
      {icon("size-4")}
    </IconButton>,
  ),
  caseOf(
    "lg",
    <IconButton label="Tải bản lớn" size="lg" variant="outline">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "ghost-busy",
    <IconButton busy label="Đang tải xuống…">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "ghost-disabled",
    <IconButton disabled label="Chưa có gì để tải">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "shortcut",
    <IconButton
      aria-keyshortcuts="Control+S"
      label="Tải xuống"
      shortcut={["Ctrl", "S"]}
    >
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "stacked-accents",
    <IconButton label="ẤỄỖỰ ấễỗự: tải xuống" variant="outline">
      {icon()}
    </IconButton>,
  ),
  caseOf(
    "at-the-edge",
    <div className="flex w-full justify-end">
      <IconButton label="Tải xuống toàn bộ">{icon()}</IconButton>
    </div>,
  ),
  exampleOf("main-action", <IconButtonMainAction />),
];

export { cases };
