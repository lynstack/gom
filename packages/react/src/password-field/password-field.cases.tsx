"use client";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { PasswordField } from "@lynstack/gom-react/password-field";
import { PasswordFieldInvalid } from "./examples/invalid.tsx";
import { PasswordFieldSignIn } from "./examples/sign-in.tsx";
import { PasswordFieldSuggested } from "./examples/suggested.tsx";
import { PasswordFieldTypedTwice } from "./examples/typed-twice.tsx";
import type { ReactNode } from "react";
import { useState } from "react";

/** A password that its app shows from the start, as one it suggests. */
function Shown(props: {
  readonly holds: string;
  readonly label: string;
}): ReactNode {
  const [visible, setVisible] = useState(true);
  return (
    <PasswordField
      className="w-full max-w-72"
      defaultValue={props.holds}
      description="Ít nhất 12 ký tự, DỄ NHỚ."
      error="Mật khẩu này ĐÃ LỘ: hãy chọn một mật khẩu khác."
      hideLabel="Ẩn mật khẩu"
      label={props.label}
      onVisibleChange={setVisible}
      showLabel="Hiện mật khẩu"
      visible={visible}
    />
  );
}

const cases: Cases = [
  exampleOf("sign-in", <PasswordFieldSignIn />),
  exampleOf("invalid", <PasswordFieldInvalid />),
  exampleOf("suggested", <PasswordFieldSuggested />),
  exampleOf("typed-twice", <PasswordFieldTypedTwice />),
  caseOf(
    "empty",
    <PasswordField
      className="w-full max-w-80"
      hideLabel="Ẩn mật khẩu"
      label="Mật khẩu"
      name="password"
      showLabel="Hiện mật khẩu"
    />,
  ),
  caseOf(
    "disabled",
    <PasswordField
      className="w-full max-w-80"
      defaultValue="matkhau-cua-toi"
      disabled
      hideLabel="Ẩn mật khẩu"
      label="Mật khẩu đã khóa"
      showLabel="Hiện mật khẩu"
    />,
  ),
  caseOf(
    "stacked-accents",
    <Shown holds="ẤỄỖỰ ấễỗự: NGUYỄN ĐỖ" label="MẬT KHẨU ẤỄỖỰ" />,
  ),
  caseOf(
    "long",
    <Shown
      holds="mot-mat-khau-rat-dai-khong-vua-mot-dong-va-chay-duoi-nut-hien"
      label="Mật khẩu mà bạn sẽ dùng để mở khóa tất cả các ghi chú của mình"
    />,
  ),
];

export { cases };
