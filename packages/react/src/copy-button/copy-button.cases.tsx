import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { CopyButtonALink } from "./examples/a-link.tsx";
import { CopyButtonInAField } from "./examples/in-a-field.tsx";
import { CopyButtonInAMenu } from "./examples/in-a-menu.tsx";
import { CopyButtonLoadedFirst } from "./examples/loaded-first.tsx";
import { CopyButtonSizes } from "./examples/sizes.tsx";
import { CopyButtonVagueLabel } from "./examples/vague-label.tsx";

/** What a case of these draws. */
interface Given {
  readonly disabled?: boolean;
  readonly label: string;
}

/** A button that copies, with its words and with its icon alone. */
function bothOf({ disabled, label }: Given): ReactNode {
  const words = {
    copiedLabel: "ĐÃ SAO CHÉP",
    failedLabel: "Trình duyệt không cho sao chép",
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        copiedLabel={words.copiedLabel}
        disabled={disabled}
        failedLabel={words.failedLabel}
        label={label}
        value="DH-1024"
      />
      <CopyButton
        copiedLabel={words.copiedLabel}
        disabled={disabled}
        failedLabel={words.failedLabel}
        label={`${label}, chỉ có biểu tượng`}
        labelHidden
        value="DH-1024"
      />
    </div>
  );
}

const cases: Cases = [
  exampleOf("a-link", <CopyButtonALink />),
  exampleOf("in-a-field", <CopyButtonInAField />),
  exampleOf("sizes", <CopyButtonSizes />),
  exampleOf("loaded-first", <CopyButtonLoadedFirst />),
  exampleOf("in-a-menu", <CopyButtonInAMenu />),
  exampleOf("vague-label", <CopyButtonVagueLabel />),
  caseOf("disabled", bothOf({ disabled: true, label: "Sao chép mã đã khóa" })),
  caseOf("stacked-accents", bothOf({ label: "ẤỄỖỰ: SAO CHÉP MÃ" })),
];

export { cases };
