"use client";

import type {
  SegmentOption,
  SegmentedControlSize,
  SegmentedControlVariant,
} from "@lynstack/gom-react/segmented-control";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { SegmentedControlFullWidth } from "./examples/full-width.tsx";
import { SegmentedControlInAToolbar } from "./examples/in-a-toolbar.tsx";
import { SegmentedControlLongWords } from "./examples/long-words.tsx";
import { SegmentedControlMuted } from "./examples/muted.tsx";
import { SegmentedControlTheme } from "./examples/theme.tsx";
import { SegmentedControlWithIcons } from "./examples/with-icons.tsx";
import { useState } from "react";

/** A segmented control that an app holds, as every app does: it shows the choice a person makes. */
function Held(props: {
  readonly className?: string;
  readonly disabled?: boolean;
  readonly holds: string;
  readonly label: ReactNode;
  readonly name?: string;
  readonly options: readonly SegmentOption[];
  readonly size?: SegmentedControlSize;
  readonly variant?: SegmentedControlVariant;
}): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <SegmentedControl
      className={props.className}
      disabled={props.disabled}
      label={props.label}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      size={props.size}
      value={value}
      variant={props.variant}
    />
  );
}

/** What an editor shows of a text. */
const VIEWS: readonly SegmentOption[] = [
  { label: "Xem", value: "xem" },
  { label: "Mã nguồn", value: "ma-nguon" },
];

/** How the app looks. */
const LOOKS: readonly SegmentOption[] = [
  { label: "Sáng", value: "sang" },
  { label: "Tối", value: "toi" },
  { label: "Theo máy", value: "theo-may" },
];

const cases: Cases = [
  exampleOf("theme", <SegmentedControlTheme />),
  exampleOf("with-icons", <SegmentedControlWithIcons />),
  caseOf("two", <Held holds="xem" label="Chế độ xem" options={VIEWS} />),
  caseOf(
    "small",
    <Held holds="toi" label="Giao diện" options={LOOKS} size="sm" />,
  ),
  caseOf(
    "compact",
    <div className="grid justify-items-start gap-4">
      <Held holds="toi" label="Giao diện" options={LOOKS} size="compact" />
      <Held
        holds="sang"
        label="Giao diện, nền xám"
        options={LOOKS}
        size="compact"
        variant="muted"
      />
    </div>,
  ),
  exampleOf("muted", <SegmentedControlMuted />),
  caseOf(
    "muted-small",
    <Held
      holds="toi"
      label="Giao diện"
      options={LOOKS}
      size="sm"
      variant="muted"
    />,
  ),
  caseOf(
    "muted-disabled",
    <Held
      disabled
      holds="toi"
      label="Giao diện đã khóa"
      options={LOOKS}
      variant="muted"
    />,
  ),
  exampleOf("in-a-toolbar", <SegmentedControlInAToolbar />),
  exampleOf("full-width", <SegmentedControlFullWidth />),
  caseOf(
    "disabled",
    <Held disabled holds="toi" label="Giao diện đã khóa" options={LOOKS} />,
  ),
  caseOf(
    "disabled-segment",
    <Held
      holds="sang"
      label="Giao diện của trang"
      options={[
        { label: "Sáng", value: "sang" },
        { disabled: true, label: "Tối", value: "toi" },
        { label: "Theo máy", value: "theo-may" },
      ]}
    />,
  ),
  caseOf(
    "in-a-form",
    <form>
      <Held
        holds="toi"
        label="Giao diện khi đọc"
        name="giao-dien"
        options={LOOKS}
      />
    </form>,
  ),
  caseOf(
    "stacked-accents",
    <div className="grid w-full max-w-80 gap-4">
      <Held
        className="w-full"
        holds="de-doc"
        label="ẤỄỖỰ ấễỗự"
        options={[
          { label: "DỄ ĐỌC", value: "de-doc" },
          { label: "HỖ TRỢ", value: "ho-tro" },
          { label: "Tự động", value: "tu-dong" },
        ]}
      />
      <Held
        holds="nguyen"
        label="Giọng đọc"
        options={[
          { label: "NGUYỄN", value: "nguyen" },
          { label: "ĐỖ QUYÊN", value: "do" },
        ]}
        size="sm"
      />
    </div>,
  ),
  caseOf(
    "long",
    <div className="grid w-full max-w-64 gap-4">
      <Held
        className="w-full"
        holds="mat-khau"
        label="Mã hóa bản ghi này"
        options={[
          { label: "Không mã hóa", value: "khong" },
          { label: "Cụm mật khẩu", value: "mat-khau" },
          { label: "Liên kết bí mật", value: "lien-ket" },
        ]}
      />
    </div>,
  ),
  caseOf(
    "crowded",
    <div className="grid w-full max-w-48 gap-4">
      <Held
        className="w-full"
        holds="tat-ca"
        label="Loại tệp"
        options={[
          { label: "Tất cả", value: "tat-ca" },
          { label: "Văn bản", value: "van-ban" },
          { label: "Hình ảnh", value: "hinh-anh" },
          { label: "Âm thanh", value: "am-thanh" },
          { label: "Tệp khác", value: "tep-khac" },
        ]}
      />
    </div>,
  ),
  exampleOf("long-words", <SegmentedControlLongWords />),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-64 gap-4">
      <Held
        holds="sang"
        label="GiaoDiệnCủaỨngDụngKhôngCóKhoảngTrắngNàoĐểXuốngDòng"
        options={LOOKS}
      />
    </div>,
  ),
];

export { cases };
