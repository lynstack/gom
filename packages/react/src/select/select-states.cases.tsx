import type {
  SelectOption,
  SelectOptionGroup,
} from "@lynstack/gom-react/select";
import { Button } from "@lynstack/gom-react/button";
import { Held } from "./select-held.cases.tsx";
import type { ReactNode } from "react";
import { SelectInADialog } from "./select-in-a-dialog.cases.tsx";

/** A column as wide as a form on a phone, which a select fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

/** The languages that a voice reads in. */
const LANGUAGES: readonly SelectOption[] = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** The cities whose voices read, each a label with marks: two start with Đ, and one cannot be chosen. */
const CITIES: readonly SelectOption[] = [
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Đà Nẵng", value: "da-nang" },
  { disabled: true, label: "Huế", value: "hue" },
  { label: "Đồng Hới", value: "dong-hoi" },
  { label: "Sài Gòn", value: "sai-gon" },
];

/** Voices under the language they read in, with stacked accents: the first is too long for a narrow list, and one cannot be chosen. */
const VOICES: readonly SelectOptionGroup[] = [
  {
    label: "Tiếng Việt: ẤỄỖỰ",
    options: [
      {
        label: "Tiếng Việt (Ấ, Ễ, ỗ, ự) — giọng miền Bắc, đọc chậm rãi",
        value: "bac",
      },
      { label: "Đà Nẵng — giọng miền Trung", value: "trung" },
      { disabled: true, label: "Sài Gòn — giọng miền Nam", value: "nam" },
    ],
  },
  { label: "English", options: [{ label: "English — Sam", value: "sam" }] },
];

/**
 * What the cases of a select that its tests alone drive draw, in
 * Vietnamese. They are handed to the select's cases from one module,
 * which names them.
 */
const none: ReactNode = (
  <div className={COLUMN}>
    <Held label="Thành phố" options={CITIES} placeholder="Chọn một thành phố" />
  </div>
);

const chosen: ReactNode = (
  <div className={COLUMN}>
    <Held holds="vi" label="Ngôn ngữ" options={LANGUAGES} />
  </div>
);

const compact: ReactNode = (
  <div className={COLUMN}>
    <Held
      holds="vi"
      label="Ngôn ngữ (Ấ, Ễ)"
      options={LANGUAGES}
      size="compact"
    />
  </div>
);

const disabled: ReactNode = (
  <div className={COLUMN}>
    <Held
      description="Chưa có giọng nào để chọn."
      disabled
      label="Giọng đọc"
      options={[]}
      placeholder="Chọn một giọng đọc"
    />
  </div>
);

const labelHiddenDescribed: ReactNode = (
  <div className={COLUMN}>
    <Held
      description="Giọng đọc dùng ngôn ngữ này."
      error="Ngôn ngữ này chưa được hỗ trợ."
      holds="ja"
      label="Ngôn ngữ của giọng đọc"
      labelHidden
      options={LANGUAGES}
    />
  </div>
);

const stackedAccents: ReactNode = (
  <div className="grid w-full max-w-62 gap-4">
    <Held
      description="Ấn để mở; ễ, ỗ và ự phải đủ dấu."
      error="Ngôn ngữ này chưa được hỗ trợ: Ễ, ỗ, ự."
      holds="bac"
      label="Ngôn ngữ của giọng đọc (Ấ, Ễ)"
      options={VOICES}
    />
    <Held
      label="Họ và tên người đọc"
      options={VOICES}
      placeholder="ĐỖ QUYÊN: ẤỄỖỰ"
    />
  </div>
);

const longLabel: ReactNode = (
  <div className="grid w-full max-w-72 gap-4">
    <Held
      description="Chúng tôi chỉ dùng ngôn ngữ này để đọc văn bản, và bạn đổi lại được bất cứ lúc nào."
      error="Ngôn ngữ này chưa lưu được: hãy thử lại sau ít phút, hoặc chọn một ngôn ngữ khác."
      holds="bac"
      label="Ngôn ngữ mà giọng đọc dùng để đọc văn bản của bạn"
      options={VOICES}
    />
  </div>
);

/** With nothing chosen and no placeholder: the trigger holds no words, and is as tall as any. */
const empty: ReactNode = (
  <div className={COLUMN}>
    <Held label="Giọng đọc chưa chọn" options={LANGUAGES} />
  </div>
);

/**
 * In a form that the browser resets, which no app answers: one select
 * first drawn with a choice, and one first drawn with none.
 */
const reset: ReactNode = (
  <form className={COLUMN}>
    <Held
      holds="da-nang"
      label="Thành phố của giọng đọc"
      name="thanh-pho"
      options={CITIES}
    />
    <Held
      label="Ngôn ngữ của văn bản"
      name="ngon-ngu"
      options={LANGUAGES}
      placeholder="Chọn một ngôn ngữ"
    />
    <Button type="reset">Đặt lại</Button>
  </form>
);

/** As tall as the screen, with the select at its bottom: there is no room under it. */
const atTheBottom: ReactNode = (
  <div className="grid min-h-dvh w-full max-w-80 content-end">
    <Held holds="da-nang" label="Thành phố ở cuối trang" options={CITIES} />
  </div>
);

/** In a dialog, whose list is in front of it. */
const inADialog: ReactNode = <SelectInADialog />;

export {
  atTheBottom,
  chosen,
  compact,
  disabled,
  empty,
  inADialog,
  labelHiddenDescribed,
  longLabel,
  none,
  reset,
  stackedAccents,
};
