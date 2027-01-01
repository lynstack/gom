import { CITIES, PEOPLE, VOICES } from "./combobox-options.cases.tsx";
import { Button } from "@lynstack/gom-react/button";
import { ComboboxInADialog } from "./combobox-in-a-dialog.cases.tsx";
import { ComboboxWithIcons } from "./combobox-with-icons.cases.tsx";
import { Held } from "./combobox-held.cases.tsx";
import { HeldSeveral } from "./combobox-held-several.cases.tsx";
import type { ReactNode } from "react";

function created(): void {
  // The case shows the row alone.
}

/** A column as wide as a form on a phone, which a combobox fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

/**
 * What the cases of a combobox that its tests alone drive draw, in
 * Vietnamese. They are handed to its cases from one module, which names
 * them.
 */
const none: ReactNode = (
  <div className={COLUMN}>
    <Held label="Thành phố" options={CITIES} placeholder="Tìm thành phố" />
  </div>
);

const chosen: ReactNode = (
  <div className={COLUMN}>
    <Held holds="da-nang" label="Thành phố" options={CITIES} />
  </div>
);

const several: ReactNode = (
  <div className={COLUMN}>
    <HeldSeveral
      holds={["lan", "minh"]}
      label="Người nhận"
      name="nguoi-nhan"
      options={PEOPLE}
      placeholder="Tìm theo tên"
    />
  </div>
);

const severalEmpty: ReactNode = (
  <div className={COLUMN}>
    <HeldSeveral
      label="Người nhận"
      options={PEOPLE}
      placeholder="Tìm theo tên"
    />
  </div>
);

const compact: ReactNode = (
  <div className={COLUMN}>
    <Held holds="da-nang" label="Thành phố" options={CITIES} size="compact" />
    <HeldSeveral
      holds={["lan"]}
      label="Người nhận"
      options={PEOPLE}
      size="compact"
    />
    <HeldSeveral
      label="Người duyệt"
      options={PEOPLE}
      placeholder="ĐỖ QUYÊN: ẤỄỖỰ"
      size="compact"
    />
  </div>
);

const disabled: ReactNode = (
  <div className={COLUMN}>
    <Held
      description="Chuyến đi này đã đóng."
      disabled
      holds="ha-noi"
      label="Thành phố"
      options={CITIES}
    />
    <HeldSeveral disabled holds={["lan"]} label="Người nhận" options={PEOPLE} />
  </div>
);

const severalBusy: ReactNode = (
  <div className={COLUMN}>
    <HeldSeveral
      busy
      holds={["lan", "minh"]}
      label="Người nhận"
      options={PEOPLE}
    />
  </div>
);

const loading: ReactNode = (
  <div className={COLUMN}>
    <Held label="Thành phố" loadingText="Đang tìm…" options={[]} />
  </div>
);

const creates: ReactNode = (
  <div className={COLUMN}>
    <Held
      create={{
        label: (text: string) => `Tạo “${text}”`,
        onCreate: created,
      }}
      label="Thành phố"
      options={CITIES}
    />
  </div>
);

const labelHiddenDescribed: ReactNode = (
  <div className={COLUMN}>
    <Held
      description="Nơi chuyến đi bắt đầu."
      error="Thành phố này chưa có chuyến."
      holds="dong-hoi"
      label="Thành phố đi"
      labelHidden
      options={CITIES}
    />
  </div>
);

const stackedAccents: ReactNode = (
  <div className="grid w-full max-w-62 gap-4">
    <Held
      description="Ấn để mở; ễ, ỗ và ự phải đủ dấu."
      error="Giọng này chưa được hỗ trợ: Ễ, ỗ, ự."
      holds="bac"
      label="Giọng đọc (Ấ, Ễ)"
      options={VOICES}
    />
    <Held
      label="Họ và tên người đọc"
      options={VOICES}
      placeholder="ĐỖ QUYÊN: ẤỄỖỰ"
    />
    <HeldSeveral
      holds={["en", "ngoc"]}
      label="Người nhận (Ấ, Ễ)"
      options={PEOPLE}
    />
  </div>
);

/** In a form that the browser resets, which no app answers. */
const reset: ReactNode = (
  <form className={COLUMN}>
    <Held holds="da-nang" label="Thành phố" name="thanh-pho" options={CITIES} />
    <Button type="reset">Đặt lại</Button>
  </form>
);

/** As tall as the screen, with the combobox at its bottom: there is no room under it. */
const atTheBottom: ReactNode = (
  <div className="grid min-h-dvh w-full max-w-80 content-end">
    <Held holds="da-nang" label="Thành phố ở cuối trang" options={CITIES} />
  </div>
);

/** In a dialog, whose list is in front of it. */
const inADialog: ReactNode = <ComboboxInADialog />;

/** With an icon in each option, in the box and in each chip. */
const withIcons: ReactNode = <ComboboxWithIcons />;

export {
  atTheBottom,
  chosen,
  compact,
  creates,
  disabled,
  inADialog,
  labelHiddenDescribed,
  loading,
  none,
  reset,
  several,
  severalBusy,
  severalEmpty,
  stackedAccents,
  withIcons,
};
