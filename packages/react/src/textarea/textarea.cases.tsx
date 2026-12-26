"use client";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { TextareaInAForm } from "./examples/in-a-form.tsx";
import { TextareaInvalid } from "./examples/invalid.tsx";
import { TextareaLabelHidden } from "./examples/label-hidden.tsx";
import { TextareaOneLine } from "./examples/one-line.tsx";
import { TextareaRows } from "./examples/rows.tsx";
import { TextareaWithDescription } from "./examples/with-description.tsx";
import { useState } from "react";

/** A text area that an app holds, as every app does: it shows what a person writes. */
function Held(props: {
  readonly description?: ReactNode;
  readonly disabled?: boolean;
  readonly error?: ReactNode;
  readonly holds?: string;
  readonly label: ReactNode;
  readonly placeholder?: string;
  readonly rows?: number;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "");
  return (
    <Textarea
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      label={props.label}
      onValueChange={setValue}
      placeholder={props.placeholder}
      rows={props.rows}
      value={value}
    />
  );
}

/** A column as wide as a form on a phone, which a text area fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

/** A message taller than three rows, so that it scrolls in its text area. */
const LETTER = [
  "Chào Lan,",
  "",
  "Mình gửi bạn bản ghi âm của buổi họp hôm thứ Ba. Phần đầu hơi nhỏ tiếng, từ phút thứ năm trở đi thì rõ hơn.",
  "",
  "Bạn nghe thử rồi cho mình biết đoạn nào cần thu lại nhé.",
  "",
  "Cảm ơn bạn,",
  "Tâm",
].join("\n");

const cases: Cases = [
  exampleOf("with-description", <TextareaWithDescription />),
  caseOf(
    "empty",
    <div className={COLUMN}>
      <Held label="Ghi chú" placeholder="Phần đầu hơi nhỏ tiếng." />
    </div>,
  ),
  caseOf(
    "filled",
    <div className={COLUMN}>
      <Held
        holds={"Phần đầu hơi nhỏ tiếng.\nTừ phút thứ năm thì rõ hơn."}
        label="Ghi chú đã lưu"
      />
    </div>,
  ),
  exampleOf("invalid", <TextareaInvalid />),
  caseOf(
    "scrolls",
    <div className={COLUMN}>
      <Held holds={LETTER} label="Lời nhắn đã viết" />
    </div>,
  ),
  caseOf(
    "disabled",
    <div className={COLUMN}>
      <Held
        disabled
        holds={"Phần đầu hơi nhỏ tiếng.\nTừ phút thứ năm thì rõ hơn."}
        label="Ghi chú đã khóa"
      />
    </div>,
  ),
  exampleOf("rows", <TextareaRows />),
  exampleOf("label-hidden", <TextareaLabelHidden />),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        error="Ễ, Ỗ và Ự chưa được hỗ trợ."
        holds={"ẤỄỖỰ ấễỗự: NGUYỄN ĐỖ\nỄ Ỗ Ự ở dòng hai\nvà ở dòng ba: ẬỆỘ"}
        label="ẤỄỖỰ ấễỗự"
      />
      <Held label="Họ và tên" placeholder="NGUYỄN THỊ ĐỖ QUYÊN" rows={2} />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-72 gap-4">
      <Held
        description="Chúng tôi chỉ hiện những dòng này cho người có đường dẫn, và xóa chúng cùng với tệp."
        error="Đường dẫn này chưa mở được: hãy kiểm tra lại từng chữ, hoặc dán lại từ thanh địa chỉ."
        holds="https://vidu.example.vn/mot-duong-dan-rat-dai-khong-co-khoang-trang-nao-de-xuong-dong/ban-ghi-am-thang-12.mp3 là tệp cần nghe."
        label="Đường dẫn và ghi chú mà bạn muốn người nhận đọc trước khi mở tệp ghi âm"
      />
    </div>,
  ),
  exampleOf("one-line", <TextareaOneLine />),
  exampleOf("in-a-form", <TextareaInAForm />),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-72 gap-4">
      <Held
        description="Xem huong_dan_viet_ghi_chu_khong_co_khoang_trang_nao_de_xuong_dong trước khi viết."
        error="ban_ghi_am_buoi_hop_thu_ba_cua_phong_kinh_doanh_ban_chinh_thuc.mp3 chưa mở được."
        holds="Phần đầu hơi nhỏ tiếng."
        label="GhiChúKhôngCóKhoảngTrắngNàoĐểXuốngDòngTrongThưMụcLưuTrữ"
      />
    </div>,
  ),
];

export { cases };
