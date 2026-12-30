"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SliderDisabled } from "./examples/disabled.tsx";
import { SliderExactNumber } from "./examples/exact-number.tsx";
import { SliderSpeed } from "./examples/speed.tsx";
import { SliderWithDescription } from "./examples/with-description.tsx";
import { SliderWithPresets } from "./examples/with-presets.tsx";

/** A slider from 0 to 100 that an app holds, as every app does. */
function Held(props: {
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly name?: string;
  readonly opens: number;
}): ReactNode {
  const [value, setValue] = useState(props.opens);
  return (
    <Slider
      description={props.description}
      disabled={props.disabled}
      label={props.label}
      labelHidden={props.labelHidden}
      name={props.name}
      onValueChange={setValue}
      value={value}
      valueText={`${value}%`}
    />
  );
}

/** A column as wide as a panel of settings, which a slider fills. */
const COLUMN = "grid w-full max-w-80 gap-6";

const cases: Cases = [
  exampleOf("speed", <SliderSpeed />),
  exampleOf("with-description", <SliderWithDescription />),
  exampleOf("with-presets", <SliderWithPresets />),
  exampleOf("disabled", <SliderDisabled />),
  exampleOf("exact-number", <SliderExactNumber />),
  caseOf(
    "values",
    <div className={COLUMN}>
      <Held label="Nhỏ nhất" opens={0} />
      <Held label="Một nửa" opens={50} />
      <Held label="Lớn nhất" opens={100} />
    </div>,
  ),
  caseOf(
    "off",
    <div className={COLUMN}>
      <Held
        description="Bật nhạc nền trước."
        disabled
        label="Nhạc nền"
        opens={40}
      />
    </div>,
  ),
  caseOf(
    "label-hidden",
    <div className={COLUMN}>
      <Held label="Âm lượng" labelHidden opens={60} />
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="Chỉnh khi ĐỌC DỄ, HỖ TRỢ, TỰ ĐỘNG."
        label="ẤỄỖỰ ấễỗự"
        opens={30}
      />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-64 gap-6">
      <Held
        description="Âm lượng của máy giữ nguyên, kể cả khi bạn chuyển sang bản ghi khác trong lúc đang nghe."
        label="Âm lượng của giọng đọc khi có nhạc nền đang phát cùng lúc"
        opens={70}
      />
      <Held
        description="Xem huong_dan_chinh_am_luong_khong_co_khoang_trang_nao_de_xuong_dong."
        label="ÂmLượngCủaGiọngĐọcKhiCóNhạcNềnĐangPhátCùngLúc"
        opens={70}
      />
    </div>,
  ),
  caseOf(
    "named",
    <form className={COLUMN}>
      <Held label="Âm lượng" name="am-luong" opens={60} />
    </form>,
  ),
];

export { cases };
