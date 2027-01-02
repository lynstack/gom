import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { ToggleButtonFormats } from "./examples/formats.tsx";
import { ToggleButtonSaving } from "./examples/saving.tsx";
import { ToggleButtonSetting } from "./examples/setting.tsx";
import { ToggleButtonSizes } from "./examples/sizes.tsx";
import { ToggleButtonWithWords } from "./examples/with-words.tsx";

/** A slanted letter, the icon of these cases, at 14, 16 or 20 px. */
function icon(size: "size-3.5" | "size-4" | "size-5" = "size-5"): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M7 3h5M4 13h5M9.5 3l-3 10" />
    </svg>
  );
}

/** What a case hands `onPressedChange`: a case is drawn with fixed props, so a press changes nothing. */
function keep(): void {
  // A case stays as it is drawn.
}

const cases: Cases = [
  exampleOf("formats", <ToggleButtonFormats />),
  exampleOf("with-words", <ToggleButtonWithWords />),
  exampleOf("sizes", <ToggleButtonSizes />),
  exampleOf("saving", <ToggleButtonSaving />),
  caseOf(
    "off",
    <ToggleButton
      icon={icon()}
      label="Chữ nghiêng"
      labelHidden
      onPressedChange={keep}
      pressed={false}
    />,
  ),
  caseOf(
    "on",
    <ToggleButton
      icon={icon()}
      label="Chữ nghiêng đang bật"
      labelHidden
      onPressedChange={keep}
      pressed
    />,
  ),
  caseOf(
    "xs",
    <ToggleButton
      icon={icon("size-3.5")}
      label="Nghiêng, cỡ nhỏ nhất"
      labelHidden
      onPressedChange={keep}
      pressed
      size="xs"
    />,
  ),
  caseOf(
    "sm",
    <ToggleButton
      icon={icon("size-4")}
      label="Nghiêng, cỡ nhỏ"
      labelHidden
      onPressedChange={keep}
      pressed
      size="sm"
    />,
  ),
  caseOf(
    "word-off",
    <ToggleButton label="Số dòng" onPressedChange={keep} pressed={false} />,
  ),
  caseOf(
    "word-on",
    <ToggleButton label="Đánh số dòng" onPressedChange={keep} pressed />,
  ),
  caseOf(
    "word-xs",
    <ToggleButton
      label="Dòng, cỡ nhỏ nhất"
      onPressedChange={keep}
      pressed
      size="xs"
    />,
  ),
  caseOf(
    "word-sm",
    <ToggleButton
      label="Dòng, cỡ nhỏ"
      onPressedChange={keep}
      pressed
      size="sm"
    />,
  ),
  caseOf(
    "with-icon",
    <ToggleButton
      icon={icon("size-4")}
      label="In nghiêng"
      onPressedChange={keep}
      pressed
    />,
  ),
  caseOf(
    "on-busy",
    <ToggleButton
      busy
      icon={icon()}
      label="Đang ghim…"
      labelHidden
      onPressedChange={keep}
      pressed
    />,
  ),
  caseOf(
    "off-disabled",
    <ToggleButton
      disabled
      icon={icon()}
      label="Chưa chọn chữ nào"
      labelHidden
      onPressedChange={keep}
      pressed={false}
    />,
  ),
  caseOf(
    "stacked-accents",
    <ToggleButton
      icon={icon()}
      label="ẤỄỖỰ ấễỗự: chữ nghiêng"
      labelHidden
      onPressedChange={keep}
      pressed={false}
    />,
  ),
  caseOf(
    "long-label",
    <div className="w-40">
      <ToggleButton
        label="Ấn để hiện số của từng dòng trong ghi chú"
        onPressedChange={keep}
        pressed
      />
    </div>,
  ),
  exampleOf("setting", <ToggleButtonSetting />),
];

export { cases };
