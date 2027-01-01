"use client";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import {
  labelHidden,
  labelHiddenStates,
  selectAll,
} from "./checkbox-of-rows.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { CheckboxDisabled } from "./examples/disabled.tsx";
import { CheckboxGroupExample } from "./examples/group.tsx";
import { CheckboxInvalid } from "./examples/invalid.tsx";
import { CheckboxOnOrOff } from "./examples/on-or-off.tsx";
import { CheckboxRequired } from "./examples/required.tsx";
import { CheckboxSaving } from "./examples/saving.tsx";
import { CheckboxWithDescription } from "./examples/with-description.tsx";
import { Held } from "./checkbox-held.cases.tsx";

/** A column as wide as a form on a phone, which a checkbox and a group fill. */
const COLUMN = "grid w-full max-w-80 gap-6";

/** What a person can be emailed about. */
const EVENTS = [
  { label: "Giọng đọc đã sẵn sàng", value: "san-sang" },
  { label: "Có người nghe lần đầu", value: "nghe" },
  {
    description: "Khi còn dưới một nghìn ký tự.",
    label: "Sắp hết ký tự",
    value: "het",
  },
];

const cases: Cases = [
  exampleOf("group", <CheckboxGroupExample />),
  exampleOf("with-description", <CheckboxWithDescription />),
  caseOf(
    "unchecked",
    <div className={COLUMN}>
      <Held label="Nhớ thiết bị này" />
    </div>,
  ),
  caseOf(
    "checked",
    <div className={COLUMN}>
      <Held holds label="Gửi email khi giọng đọc sẵn sàng" />
    </div>,
  ),
  caseOf(
    "mixed",
    <div className={COLUMN}>
      <Held holds="indeterminate" label="Tất cả các chương" />
    </div>,
  ),
  exampleOf("invalid", <CheckboxInvalid />),
  exampleOf("required", <CheckboxRequired />),
  exampleOf("saving", <CheckboxSaving />),
  caseOf(
    "checked-busy",
    <div className={COLUMN}>
      <Held busy holds label="Sao lưu tự động" />
    </div>,
  ),
  caseOf(
    "mixed-disabled",
    <div className={COLUMN}>
      <Held disabled holds="indeterminate" label="Tất cả các tệp" />
    </div>,
  ),
  caseOf(
    "checked-disabled",
    <div className={COLUMN}>
      <Held disabled holds label="Đồng bộ qua mạng di động" />
    </div>,
  ),
  exampleOf("select-all", selectAll),
  exampleOf("label-hidden", labelHidden),
  caseOf("label-hidden-states", labelHiddenStates),
  exampleOf("disabled", <CheckboxDisabled />),
  caseOf(
    "group-invalid",
    <div className={COLUMN}>
      <Held
        error="Hãy chọn ít nhất một mục."
        label="Gửi email cho tôi khi"
        options={EVENTS}
      />
    </div>,
  ),
  caseOf(
    "group-busy",
    <div className={COLUMN}>
      <Held
        busy
        description="Bạn đổi lại được bất cứ lúc nào."
        error="Chưa lưu được lần trước."
        checks={["san-sang"]}
        label="Báo cho tôi khi"
        options={EVENTS}
      />
    </div>,
  ),
  caseOf(
    "group-disabled",
    <div className={COLUMN}>
      <Held
        description="Chỉ chủ của giọng đọc đổi được."
        disabled
        error="Giọng đọc này đã khóa."
        checks={["nghe"]}
        label="Nhắn cho tôi khi"
        options={EVENTS}
      />
    </div>,
  ),
  caseOf(
    "in-a-form",
    <form className={COLUMN}>
      <Held holds label="Nhận bản tin hằng tuần" name="ban-tin" />
      <Held
        checks={["san-sang", "het"]}
        label="Thông báo qua email"
        name="email"
        options={EVENTS}
      />
    </form>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        error="CHƯA ĐƯỢC: hãy thử lại ở MỤC ẤY."
        label="ẤỄỖỰ ấễỗự"
      />
      <Held
        description="Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ."
        error="CHƯA ĐƯỢC: hãy chọn ít nhất MỘT MỤC."
        label="ẤỄỖỰ ấễỗự: gửi email khi"
        options={[
          {
            description: "Ở MỖI lần đổi.",
            label: "TỰ ĐỘNG lưu",
            value: "tu-dong",
          },
          { label: "HỖ TRỢ trả lời", value: "ho-tro" },
        ]}
      />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-58 gap-6">
      <Held
        description="Bạn tắt được bất cứ lúc nào trong phần cài đặt của tài khoản."
        error="Lựa chọn này chưa lưu được: hãy thử lại sau ít phút nữa."
        holds
        label="Gửi email cho tôi mỗi khi một giọng đọc mới đã sẵn sàng để nghe"
      />
      <Held
        error="Hãy chọn ít nhất một mục để chúng tôi biết khi nào gửi."
        label="Những lúc mà bạn muốn chúng tôi gửi email cho bạn"
        options={[
          {
            description:
              "Kể cả khi bạn đã đổi tên giọng đọc, hoặc chuyển nó sang một thư mục khác.",
            label: "Một giọng đọc mới của bạn đã sẵn sàng để nghe",
            value: "san-sang",
          },
          {
            label:
              "https://vidu.example.vn/mot-duong-dan-rat-dai-khong-co-khoang-trang-nao",
            value: "dia-chi",
          },
        ]}
      />
    </div>,
  ),
  exampleOf("on-or-off", <CheckboxOnOrOff />),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-58 gap-6">
      <Held
        description="Xem huong_dan_nhan_email_khong_co_khoang_trang_nao_de_xuong_dong trước khi chọn."
        error="thong_bao_qua_email_cua_phong_kinh_doanh_ban_chinh_thuc chưa lưu được."
        label="NhữngLúcMàBạnMuốnChúngTôiGửiEmailChoBạnTrongTuầnNày"
        options={EVENTS}
      />
    </div>,
  ),
];

export { cases };
