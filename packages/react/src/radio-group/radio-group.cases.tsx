"use client";

import type {
  RadioGroupOrientation,
  RadioGroupVariant,
  RadioOption,
} from "@lynstack/gom-react/radio-group";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import { RadioGroupCards } from "./examples/cards.tsx";
import { RadioGroupHorizontal } from "./examples/horizontal.tsx";
import { RadioGroupInvalid } from "./examples/invalid.tsx";
import { RadioGroupLabelHidden } from "./examples/label-hidden.tsx";
import { RadioGroupRequired } from "./examples/required.tsx";
import { RadioGroupWithDescription } from "./examples/with-description.tsx";
import { RadioGroupYesOrNo } from "./examples/yes-or-no.tsx";
import type { ReactNode } from "react";
import { useState } from "react";

/** A radio group that an app holds, as every app does: it shows the choice a person makes. */
function Held(props: {
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly name?: string;
  readonly options: readonly RadioOption[];
  readonly orientation?: RadioGroupOrientation;
  readonly variant?: RadioGroupVariant;
}): ReactNode {
  const [value, setValue] = useState(props.holds);
  return (
    <RadioGroup
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      name={props.name}
      onValueChange={setValue}
      options={props.options}
      orientation={props.orientation}
      value={value}
      variant={props.variant}
    />
  );
}

/** A column as wide as a form on a phone, which a group fills. */
const COLUMN = "grid w-full max-w-80 gap-6";

/** Who can listen to a recording. */
const AUDIENCE: readonly RadioOption[] = [
  { label: "Chỉ mình tôi", value: "toi" },
  {
    description: "Ai có đường dẫn đều nghe được, không cần đăng nhập.",
    label: "Người có đường dẫn",
    value: "duong-dan",
  },
  { label: "Mọi người", value: "moi-nguoi" },
];

/** The devices that can take a file. */
const DEVICES: readonly RadioOption[] = [
  { label: "Điện thoại của Lan", value: "dien-thoai" },
  { label: "Máy tính ở nhà", value: "may-tinh" },
];

const cases: Cases = [
  exampleOf("with-description", <RadioGroupWithDescription />),
  exampleOf("cards", <RadioGroupCards />),
  caseOf(
    "none",
    <div className={COLUMN}>
      <Held label="Ai được nghe" options={AUDIENCE} />
    </div>,
  ),
  caseOf(
    "chosen",
    <div className={COLUMN}>
      <Held holds="duong-dan" label="Ai được xem" options={AUDIENCE} />
    </div>,
  ),
  exampleOf("invalid", <RadioGroupInvalid />),
  caseOf(
    "cards-invalid",
    <div className={COLUMN}>
      <Held
        error="Hãy chọn một thiết bị."
        label="Gửi tới thiết bị nào"
        options={DEVICES}
        variant="card"
      />
    </div>,
  ),
  exampleOf("horizontal", <RadioGroupHorizontal />),
  exampleOf("label-hidden", <RadioGroupLabelHidden />),
  caseOf(
    "disabled",
    <div className={COLUMN}>
      <Held
        description="Chỉ chủ của bản ghi đổi được."
        disabled
        error="Bản ghi này đã khóa."
        holds="duong-dan"
        label="Ai được tải về"
        options={AUDIENCE}
      />
      <Held
        disabled
        holds="may-tinh"
        label="Thiết bị đã khóa"
        options={DEVICES}
        variant="card"
      />
    </div>,
  ),
  caseOf(
    "disabled-choice",
    <div className={COLUMN}>
      <Held
        holds="toi"
        label="Ai được sửa"
        options={[
          { label: "Chỉ mình tôi", value: "toi" },
          { disabled: true, label: "Người có đường dẫn", value: "duong-dan" },
          { label: "Mọi người", value: "moi-nguoi" },
        ]}
      />
    </div>,
  ),
  caseOf(
    "in-a-form",
    <form className={COLUMN}>
      <Held
        holds="may-tinh"
        label="Thiết bị nhận tệp"
        name="thiet-bi"
        options={DEVICES}
        variant="card"
      />
    </form>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        error="Ễ, Ỗ và Ự chưa được hỗ trợ."
        holds="de-doc"
        label="ẤỄỖỰ ấễỗự"
        options={[
          { description: "ẬỆỘ ở dòng hai.", label: "DỄ ĐỌC", value: "de-doc" },
          { label: "HỖ TRỢ", value: "ho-tro" },
          { label: "Tự động", value: "tu-dong" },
        ]}
      />
      <Held
        holds="nguyen"
        label="Giọng đọc của NGUYỄN ĐỖ"
        options={[
          { description: "ẤỄỖỰ ấễỗự", label: "NGUYỄN", value: "nguyen" },
          { description: "Tự động ngắt câu", label: "ĐỖ QUYÊN", value: "do" },
        ]}
        variant="card"
      />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-72 gap-6">
      <Held
        description="Chúng tôi chỉ hiện bản ghi này cho những người bạn chọn ở đây, và bạn đổi lại được bất cứ lúc nào."
        error="Lựa chọn này chưa lưu được: hãy thử lại sau ít phút, hoặc chọn một lựa chọn khác."
        holds="duong-dan"
        label="Những ai được nghe bản ghi âm của buổi họp hôm thứ Ba tuần trước"
        options={[
          {
            description:
              "Ai có đường dẫn đều nghe được, không cần đăng nhập, kể cả khi bạn đã đổi tên bản ghi.",
            label: "Người có đường dẫn đến bản ghi âm này",
            value: "duong-dan",
          },
          {
            label:
              "https://vidu.example.vn/mot-duong-dan-rat-dai-khong-co-khoang-trang-nao",
            value: "dia-chi",
          },
        ]}
      />
      <Held
        holds="toi"
        label="Giọng này của ai"
        options={[
          {
            description: "Tôi tự thu giọng mình.",
            label: "Của tôi",
            value: "toi",
          },
          {
            description: "Người ấy đã đồng ý.",
            label: "Của người khác",
            value: "nguoi-khac",
          },
        ]}
        orientation="horizontal"
        variant="card"
      />
    </div>,
  ),
  exampleOf("yes-or-no", <RadioGroupYesOrNo />),
  exampleOf("required", <RadioGroupRequired />),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-72 gap-6">
      <Held
        description="Xem huong_dan_chia_se_ban_ghi_khong_co_khoang_trang_nao_de_xuong_dong trước khi chọn."
        error="ban_ghi_am_buoi_hop_thu_ba_cua_phong_kinh_doanh_ban_chinh_thuc.mp3 chưa chia sẻ được."
        label="NhữngAiĐượcNgheBảnGhiÂmCủaBuổiHọpHômThứBaTuầnTrước"
        options={AUDIENCE}
      />
    </div>,
  ),
];

export { cases };
