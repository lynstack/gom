"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SwitchDisabled } from "./examples/disabled.tsx";
import { SwitchInAForm } from "./examples/in-a-form.tsx";
import { SwitchOff } from "./examples/off.tsx";
import { SwitchSaving } from "./examples/saving.tsx";
import { SwitchWithDescription } from "./examples/with-description.tsx";

/** A switch that an app holds, as every app does: it turns when a person turns it. */
function Held(props: {
  readonly description?: ReactNode;
  readonly label: ReactNode;
  readonly name?: string;
  readonly on?: boolean;
}): ReactNode {
  const [checked, setChecked] = useState(props.on ?? false);
  return (
    <Switch
      checked={checked}
      description={props.description}
      label={props.label}
      name={props.name}
      onCheckedChange={setChecked}
    />
  );
}

/** What an app passes a switch that cannot be turned: it is never called. */
function ignore(): void {
  // Nothing to do.
}

/** A column as wide as a panel of settings, which a switch fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

const cases: Cases = [
  exampleOf("off", <SwitchOff />),
  caseOf(
    "on",
    <div className={COLUMN}>
      <Held label="Tự động phát" on />
    </div>,
  ),
  exampleOf("with-description", <SwitchWithDescription />),
  caseOf(
    "on-busy",
    <div className={COLUMN}>
      <Switch busy checked label="Sao lưu tự động" onCheckedChange={ignore} />
    </div>,
  ),
  caseOf(
    "off-disabled",
    <div className={COLUMN}>
      <Switch
        checked={false}
        disabled
        label="Chia sẻ vị trí"
        onCheckedChange={ignore}
      />
    </div>,
  ),
  caseOf(
    "on-disabled",
    <div className={COLUMN}>
      <Switch
        checked
        disabled
        label="Đồng bộ qua mạng di động"
        onCheckedChange={ignore}
      />
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        description="Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        label="ẤỄỖỰ ấễỗự"
        on
      />
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-64 gap-4">
      <Held
        description="Ứng dụng thử gửi lại mỗi 30 giây cho đến khi kết nối trở lại, kể cả khi bạn đã chuyển sang cuộc trò chuyện khác."
        label="Tự động gửi lại những tin nhắn chưa đến nơi khi mất kết nối mạng"
      />
    </div>,
  ),
  caseOf(
    "right-to-left",
    <div className={COLUMN} dir="rtl">
      <Held label="Thông báo đẩy" on />
    </div>,
  ),
  exampleOf("saving", <SwitchSaving />),
  exampleOf("disabled", <SwitchDisabled />),
  exampleOf("in-a-form", <SwitchInAForm />),
  caseOf(
    "named",
    <form className={COLUMN}>
      <Held label="Nhận bản tin hằng tuần" name="ban-tin" on />
      <Held label="Nhận tin khuyến mãi" name="khuyen-mai" />
    </form>,
  ),
  caseOf(
    "long-word",
    <div className="grid w-full max-w-64 gap-4">
      <Held
        description="Xem huong_dan_tu_dong_gui_lai_khong_co_khoang_trang_nao_de_xuong_dong trước khi bật."
        label="TựĐộngGửiLạiNhữngTinNhắnChưaĐếnNơiKhiMấtKếtNốiMạng"
      />
    </div>,
  ),
];

export { cases };
