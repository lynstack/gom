"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import type { TextFieldType } from "@lynstack/gom-react/text-field";
import { useState } from "react";

import {
  affixed,
  affixedCompact,
  affixedDisabled,
  affixedInvalid,
  affixes,
  besideAButton,
  withActions,
} from "./text-field-affixed.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { TextFieldCompact } from "./examples/compact.tsx";
import { TextFieldInAForm } from "./examples/in-a-form.tsx";
import { TextFieldInvalid } from "./examples/invalid.tsx";
import { TextFieldLabelHidden } from "./examples/label-hidden.tsx";
import { TextFieldPlaceholderAsLabel } from "./examples/placeholder-as-label.tsx";
import { TextFieldWithDescription } from "./examples/with-description.tsx";

/** A text field that an app holds, as every app does: it shows what a person types. */
function Held(props: {
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly labelHidden?: boolean;
  readonly placeholder?: string;
  readonly type?: TextFieldType;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "");
  return (
    <TextField
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      labelHidden={props.labelHidden}
      onValueChange={setValue}
      placeholder={props.placeholder}
      type={props.type}
      value={value}
    />
  );
}

/** A column as wide as a form on a phone, which a text field fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

const cases: Cases = [
  caseOf(
    "empty",
    <div className={COLUMN}>
      <Held label="Tên tệp" placeholder="ghi-chu.txt" />
    </div>,
  ),
  caseOf(
    "filled",
    <div className={COLUMN}>
      <Held holds="bao-cao-thang-12.pdf" label="Tên tệp đã lưu" />
    </div>,
  ),
  exampleOf("with-description", <TextFieldWithDescription />),
  exampleOf("invalid", <TextFieldInvalid />),
  caseOf(
    "disabled",
    <div className={COLUMN}>
      <Held disabled holds="bao-cao-thang-12.pdf" label="Tên tệp đã khóa" />
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        error="Ễ, Ỗ và Ự chưa được hỗ trợ."
        holds="ẤỄỖỰ ấễỗự: NGUYỄN ĐỖ"
        label="ẤỄỖỰ ấễỗự"
      />
      <Held label="Họ và tên" placeholder="NGUYỄN THỊ ĐỖ QUYÊN" />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-72 gap-4">
      <Held
        description="Chúng tôi chỉ dùng địa chỉ này để gửi đường dẫn, và xóa nó sau khi bạn đặt lại xong."
        error="Địa chỉ này chưa có tài khoản nào: hãy kiểm tra lại từng chữ, hoặc tạo một tài khoản mới."
        holds="mot-dia-chi-thu-dien-tu-rat-dai-khong-vua-mot-dong@vidu.example.vn"
        label="Địa chỉ thư điện tử mà bạn muốn nhận đường dẫn đặt lại mật khẩu"
        type="email"
      />
    </div>,
  ),
  exampleOf("compact", <TextFieldCompact />),
  exampleOf("label-hidden", <TextFieldLabelHidden />),
  caseOf(
    "label-hidden-described",
    <div className={COLUMN}>
      <Held
        description="Tên này hiện trong danh sách giọng của bạn."
        error="Tên này đã có người dùng."
        holds="Giọng của Tâm"
        label="Tên giọng đọc"
        labelHidden
      />
    </div>,
  ),
  exampleOf("placeholder-as-label", <TextFieldPlaceholderAsLabel />),
  exampleOf("in-a-form", <TextFieldInAForm />),
  caseOf(
    "number",
    <div className={COLUMN}>
      <Held holds="12" label="Số bản sao" type="number" />
      <Held label="Số trang" placeholder="24" type="number" />
    </div>,
  ),
  caseOf(
    "date",
    <div className={COLUMN}>
      <Held holds="2026-12-28" label="Ngày bắt đầu" type="date" />
      <Held label="Ngày kết thúc" type="date" />
    </div>,
  ),
  caseOf(
    "time",
    <div className={COLUMN}>
      <Held holds="09:30" label="Giờ hẹn" type="time" />
      <Held label="Giờ nhắc lại" type="time" />
    </div>,
  ),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-72 gap-4">
      <Held
        description="Xem huong_dan_dat_ten_tep_khong_co_khoang_trang_nao_de_xuong_dong trước khi đặt tên."
        error="bao_cao_tong_ket_cuoi_nam_cua_phong_kinh_doanh_ban_chinh_thuc.pdf đã có trong thư mục này."
        holds="bao-cao.pdf"
        label="TênTệpKhôngCóKhoảngTrắngNàoĐểXuốngDòngTrongThưMụcLưuTrữ"
      />
    </div>,
  ),
  exampleOf("affixes", affixes),
  exampleOf("with-actions", withActions),
  exampleOf("beside-a-button", besideAButton),
  caseOf("affixed", affixed),
  caseOf("affixed-invalid", affixedInvalid),
  caseOf("affixed-disabled", affixedDisabled),
  caseOf("affixed-compact", affixedCompact),
];

export { cases };
