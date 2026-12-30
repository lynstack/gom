import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { BadgeAsListItem } from "./examples/as-list-item.tsx";
import { BadgeBesideAName } from "./examples/beside-a-name.tsx";
import { BadgeCount } from "./examples/count.tsx";
import { BadgeOutlined } from "./examples/outlined.tsx";
import { BadgeSentence } from "./examples/sentence.tsx";
import { BadgeVariants } from "./examples/variants.tsx";
import { BadgeWithIcon } from "./examples/with-icon.tsx";
import type { Cases } from "#src/shared/cases.ts";

/** An icon as an app passes one: its own, 14 px, hidden from screen readers. */
function CheckIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 14 14"
    >
      <path d="m3 7.5 2.5 2.5L11 4.5" />
    </svg>
  );
}

const cases: Cases = [
  caseOf("neutral", <Badge>Bản nháp</Badge>),
  caseOf("primary", <Badge variant="primary">Chỉ xem</Badge>),
  caseOf("success", <Badge variant="success">Đã lưu</Badge>),
  caseOf("warning", <Badge variant="warning">Sắp hết hạn</Badge>),
  caseOf("destructive", <Badge variant="destructive">Đã xóa</Badge>),
  exampleOf("outlined", <BadgeOutlined />),
  exampleOf("with-icon", <BadgeWithIcon />),
  exampleOf("count", <BadgeCount />),
  caseOf(
    "stacked-accents",
    <div className="flex flex-wrap items-center gap-3">
      <Badge>ẤỄỖỰ ấễỗự</Badge>
      <Badge variant="primary">DỄ ĐỌC</Badge>
      <Badge variant="warning">Tự động gửi lại</Badge>
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-72 justify-items-start gap-3">
      <Badge variant="warning">
        <CheckIcon />Ễ Ỗ Ự: tệp đính kèm còn tải xuống được trong 04:59 nữa
      </Badge>
      <Badge variant="destructive">
        Đã xóa khỏi máy chủ sau khi có người mở đường dẫn lần đầu tiên
      </Badge>
    </div>,
  ),
  exampleOf("variants", <BadgeVariants />),
  exampleOf("beside-a-name", <BadgeBesideAName />),
  exampleOf("as-list-item", <BadgeAsListItem />),
  exampleOf("sentence", <BadgeSentence />),
];

export { cases };
