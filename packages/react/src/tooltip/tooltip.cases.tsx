import { Button } from "@lynstack/gom-react/button";
import { Tooltip } from "@lynstack/gom-react/tooltip";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { TooltipDescription } from "./examples/description.tsx";
import { TooltipInADialog } from "./examples/in-a-dialog.tsx";
import { TooltipLong } from "./examples/long.tsx";
import { TooltipMustRead } from "./examples/must-read.tsx";
import { TooltipOnALink } from "./examples/on-a-link.tsx";
import { TooltipSides } from "./examples/sides.tsx";

const cases: Cases = [
  exampleOf("description", <TooltipDescription />),
  exampleOf("long", <TooltipLong />),
  exampleOf("on-a-link", <TooltipOnALink />),
  exampleOf("sides", <TooltipSides />),
  caseOf(
    "stacked-accents",
    <Tooltip content="ẤỄỖỰ ấễỗự: giọng này đọc những đoạn dài chậm hơn, để dễ nghe và dễ hiểu hơn">
      <Button variant="outline">Giọng đọc</Button>
    </Tooltip>,
  ),
  caseOf(
    "at-the-edge",
    <div className="flex w-full justify-end">
      <Tooltip content="Chỉ mình bạn thấy bản nháp này">
        <Button>Lưu nháp</Button>
      </Tooltip>
    </div>,
  ),
  caseOf(
    "busy",
    <Tooltip content="Ai có đường dẫn đều đọc được">
      <Button busy variant="primary">
        Đang xuất bản…
      </Button>
    </Tooltip>,
  ),
  caseOf(
    "right-to-left",
    <div className="flex flex-wrap items-center gap-3" dir="rtl">
      <Tooltip content="Nơi một dòng bắt đầu" side="start">
        <Button>Đầu dòng</Button>
      </Tooltip>
      <Tooltip content="Nơi một dòng kết thúc" side="end">
        <Button>Cuối dòng</Button>
      </Tooltip>
    </div>,
  ),
  caseOf(
    "beside-without-room",
    <Tooltip content="Chỉ mình bạn thấy bản nháp này" side="end">
      <Button className="w-full">Lưu nháp</Button>
    </Tooltip>,
  ),
  caseOf("in-a-dialog", <TooltipInADialog />),
  exampleOf("must-read", <TooltipMustRead />),
];

export { cases };
