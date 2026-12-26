import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { CardAroundAField } from "./examples/around-a-field.tsx";
import { CardForAMessage } from "./examples/for-a-message.tsx";
import { CardInAList } from "./examples/in-a-list.tsx";
import { CardNote } from "./examples/note.tsx";
import { CardPadding } from "./examples/padding.tsx";
import { CardWithABar } from "./examples/with-a-bar.tsx";
import type { Cases } from "#src/shared/cases.ts";

/** The classes of a text field that a card of `field` is the edge of: no edge and no outline of its own. */
const TYPING =
  "min-h-18 bg-transparent text-sm/6 outline-none placeholder:text-muted-foreground pointer-coarse:text-base/7";

const cases: Cases = [
  exampleOf("note", <CardNote />),
  exampleOf("padding", <CardPadding />),
  exampleOf("in-a-list", <CardInAList />),
  exampleOf("with-a-bar", <CardWithABar />),
  exampleOf("around-a-field", <CardAroundAField />),
  exampleOf("for-a-message", <CardForAMessage />),
  caseOf(
    "md",
    <Card className="w-full max-w-96 text-sm">Chừa 16 px quanh nội dung.</Card>,
  ),
  caseOf(
    "sm",
    <Card className="w-full max-w-96 text-sm" padding="sm">
      Chừa 12 px quanh nội dung.
    </Card>,
  ),
  caseOf(
    "none",
    <Card className="w-full max-w-96 text-sm" padding="none">
      Nội dung chạm tới mép thẻ.
    </Card>,
  ),
  caseOf(
    "stacked-accents",
    <Card className="w-full max-w-96" padding="none">
      <p className="text-base font-semibold">ẤỄỖỰ ấễỗự: Ầm ĩ ở Ổ Ỷ</p>
    </Card>,
  ),
  caseOf(
    "long-word",
    <div className="grid w-80 max-w-full grid-cols-[1fr_1fr] gap-2 text-sm">
      <Card padding="sm">Nghiêngngảnghiêngngảnghiêngngảnghiêng</Card>
      <Card padding="sm">Một thẻ hẹp hơn chữ dài nhất của nó.</Card>
    </div>,
  ),
  caseOf(
    "with-a-control",
    <Card className="flex w-full max-w-96 flex-wrap gap-2" padding="sm">
      <Button size="sm" variant="outline">
        Chia sẻ
      </Button>
      <Button size="sm" variant="outline">
        Xoá
      </Button>
    </Card>,
  ),
  caseOf(
    "field",
    <Card className="grid w-full max-w-96 gap-2" padding="sm" variant="field">
      <textarea
        aria-label="Ghi chú mới"
        className={`${TYPING} resize-none`}
        placeholder="Viết hoặc dán ghi chú"
      />
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="ghost">
          Đính kèm tệp
        </Button>
        <Button size="sm" variant="primary">
          Lưu
        </Button>
      </div>
    </Card>,
  ),
  caseOf(
    "field-with-a-bar",
    <Card className="w-full max-w-96" padding="none" variant="field">
      <div className="flex items-center justify-between gap-2 border-b border-border py-2 ps-4 pe-2">
        <h3 className="text-sm font-semibold">Ghi chú cuộc họp</h3>
        <Button size="xs" variant="ghost">
          Sao chép
        </Button>
      </div>
      <textarea
        aria-label="Nội dung ghi chú"
        className={`${TYPING} block w-full resize-none px-4 py-3`}
        defaultValue="Ấn định ngày ra mắt: Ầm ĩ ở Ổ Ỷ"
      />
    </Card>,
  ),
];

export { cases };
