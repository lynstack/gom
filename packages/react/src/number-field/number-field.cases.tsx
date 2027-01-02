"use client";

import type {
  NumberFieldProps,
  NumberProblem,
} from "@lynstack/gom-react/number-field";
import { createElement, useState } from "react";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { NumberFieldForACode } from "./examples/for-a-code.tsx";
import { NumberFieldInAnOrder } from "./examples/in-an-order.tsx";
import { NumberFieldLanguages } from "./examples/languages.tsx";
import { NumberFieldPrice } from "./examples/price.tsx";
import { NumberFieldQuantity } from "./examples/quantity.tsx";
import { NumberFieldRefused } from "./examples/refused.tsx";

/** The messages of these cases. */
const MESSAGES: Readonly<Record<NumberProblem, string>> = {
  decimals: "Hãy nhập số nguyên.",
  max: "Lớn nhất là 50.000.000.",
  min: "Nhỏ nhất là 0.",
  "not-a-number": "Hãy nhập một số, ví dụ 150.000.",
};

/** What a case gives the field over the props of a price. */
type Given = Partial<NumberFieldProps>;

/** The names of the two buttons of the field. */
const NAMES = { decrementLabel: "Giảm", incrementLabel: "Tăng" };

/** A price that an app holds, as every app does, which starts at the `value` it is given. */
function Held(props: { readonly given: Given }): ReactNode {
  const { given } = props;
  const [value, setValue] = useState(given.value);
  return createElement(NumberField, {
    invalidText: (problem: NumberProblem) => MESSAGES[problem],
    label: "Giá bán",
    locale: "vi-VN",
    max: 50_000_000,
    min: 0,
    step: 1000,
    suffix: "đ",
    ...given,
    onValueChange: setValue,
    value,
  });
}

/** A column as wide as a form on a phone, which a number field fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

const cases: Cases = [
  exampleOf("price", <NumberFieldPrice />),
  exampleOf("quantity", <NumberFieldQuantity />),
  exampleOf("refused", <NumberFieldRefused />),
  exampleOf("languages", <NumberFieldLanguages />),
  exampleOf("in-an-order", <NumberFieldInAnOrder />),
  exampleOf("for-a-code", <NumberFieldForACode />),
  caseOf(
    "empty",
    <div className={COLUMN}>
      <Held
        given={{
          ...NAMES,
          label: "Giá bán",
          placeholder: "150.000",
          suffix: "đ",
        }}
      />
    </div>,
  ),
  caseOf(
    "filled",
    <div className={COLUMN}>
      <Held
        given={{ ...NAMES, label: "Giá đã lưu", suffix: "đ", value: 1_500_000 }}
      />
    </div>,
  ),
  caseOf(
    "invalid",
    <div className={COLUMN}>
      <Held
        given={{
          ...NAMES,
          description: "Chưa gồm thuế.",
          error: "Cửa hàng chưa nhận giá này.",
          label: "Giá mới",
          suffix: "đ",
          value: 1000,
        }}
      />
    </div>,
  ),
  caseOf(
    "disabled",
    <div className={COLUMN}>
      <Held
        given={{
          ...NAMES,
          disabled: true,
          label: "Giá đã khóa",
          suffix: "đ",
          value: 1_500_000,
        }}
      />
    </div>,
  ),
  caseOf(
    "compact",
    <div className={COLUMN}>
      <Held
        given={{
          ...NAMES,
          label: "Giá từ",
          size: "compact",
          suffix: "đ",
          value: 1_500_000,
        }}
      />
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held
        given={{
          ...NAMES,
          description: "DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG.",
          error: "Ễ, Ỗ và Ự chưa được hỗ trợ.",
          icon: <MailIcon />,
          label: "ẤỄỖỰ ấễỗự",
          prefix: "GỬI",
          suffix: "MẪU ĐỖ",
          value: 50_000_000,
        }}
      />
    </div>,
  ),
  caseOf(
    "narrow",
    <div className="grid w-64 gap-4">
      <Held
        given={{
          ...NAMES,
          label: "Giá cao nhất mà khách trả được",
          suffix: "đồng",
          value: 50_000_000,
        }}
      />
    </div>,
  ),
  caseOf(
    "label-hidden",
    <div className={COLUMN}>
      <Held
        given={{
          label: "Số bản sao",
          labelHidden: true,
          suffix: undefined,
          value: 12,
        }}
      />
    </div>,
  ),
];

export { cases };
