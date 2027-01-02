import { CopyButton } from "@lynstack/gom-react/copy-button";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

import { TextFieldAffixes } from "./examples/affixes.tsx";
import { TextFieldBesideAButton } from "./examples/beside-a-button.tsx";
import { TextFieldWithActions } from "./examples/with-actions.tsx";

/** What a case of these draws. */
interface Given {
  readonly disabled?: boolean;
  readonly error?: string;
  readonly holds: string;
  readonly label: string;
  readonly size?: "compact" | "md";
}

/** A column as wide as a form on a phone, with a text field that has all that may stand beside its text. */
function fullOf(given: Given): ReactNode {
  const { disabled, error, holds, label, size = "md" } = given;
  const copies = (
    <CopyButton
      copiedLabel="Đã copy"
      disabled={disabled}
      failedLabel="Không copy được"
      label={`Copy: ${label}`}
      labelHidden
      size={size === "compact" ? "xs" : "sm"}
      value={holds}
    />
  );
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        actions={copies}
        defaultValue={holds}
        disabled={disabled}
        error={error}
        icon={<MailIcon />}
        label={label}
        prefix="ĐỖ@"
        size={size}
        suffix=".vn"
      />
    </div>
  );
}

/** The examples of what stands beside the text: an icon and words in the field, buttons in it, and a button next to it. */
const affixes: ReactNode = <TextFieldAffixes />;
const withActions: ReactNode = <TextFieldWithActions />;
const besideAButton: ReactNode = <TextFieldBesideAButton />;

const affixed: ReactNode = fullOf({ holds: "lam", label: "Địa chỉ cửa hàng" });
const affixedInvalid: ReactNode = fullOf({
  error: "Địa chỉ này đã có người dùng.",
  holds: "lam",
  label: "Địa chỉ mới",
});
const affixedDisabled: ReactNode = fullOf({
  disabled: true,
  holds: "lam",
  label: "Địa chỉ đã khóa",
});
const affixedCompact: ReactNode = fullOf({
  holds: "ẤỄỖỰ ấễỗự",
  label: "Địa chỉ, ô nhỏ",
  size: "compact",
});

export {
  affixed,
  affixedCompact,
  affixedDisabled,
  affixedInvalid,
  affixes,
  besideAButton,
  withActions,
};
