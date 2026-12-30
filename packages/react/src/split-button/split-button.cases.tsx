import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SplitButtonPublishing } from "./examples/publishing.tsx";
import { SplitButtonShare } from "./examples/share.tsx";
import { SplitButtonSizes } from "./examples/sizes.tsx";
import { SplitButtonTested } from "./split-button-tested.cases.tsx";
import { SplitButtonUnrelated } from "./examples/unrelated.tsx";
import { SplitButtonVariants } from "./examples/variants.tsx";
import { SplitButtonWithPopover } from "./examples/with-popover.tsx";

const LABEL = "Sao chép đường dẫn";

const cases: Cases = [
  exampleOf("share", <SplitButtonShare />),
  exampleOf("variants", <SplitButtonVariants />),
  exampleOf("sizes", <SplitButtonSizes />),
  exampleOf("publishing", <SplitButtonPublishing />),
  exampleOf("with-popover", <SplitButtonWithPopover />),
  exampleOf("unrelated", <SplitButtonUnrelated />),
  caseOf(
    "primary",
    <SplitButtonTested variant="primary">{LABEL}</SplitButtonTested>,
  ),
  caseOf("secondary", <SplitButtonTested>{LABEL}</SplitButtonTested>),
  caseOf(
    "outline",
    <SplitButtonTested variant="outline">{LABEL}</SplitButtonTested>,
  ),
  caseOf(
    "sm",
    <SplitButtonTested size="sm" variant="primary">
      {LABEL}
    </SplitButtonTested>,
  ),
  caseOf(
    "compact",
    <SplitButtonTested size="compact" variant="primary">
      {LABEL}
    </SplitButtonTested>,
  ),
  caseOf(
    "busy",
    <SplitButtonTested busy variant="primary">
      Đang sao chép…
    </SplitButtonTested>,
  ),
  caseOf(
    "disabled",
    <SplitButtonTested disabled variant="outline">
      {LABEL}
    </SplitButtonTested>,
  ),
  caseOf(
    "stacked-accents",
    <SplitButtonTested variant="outline">Ấn để gỡ lỗi tự Ễ</SplitButtonTested>,
  ),
  caseOf(
    "long-label",
    <div className="w-48">
      <SplitButtonTested variant="outline">
        Sao chép liên kết cho mọi người trong nhóm
      </SplitButtonTested>
    </div>,
  ),
  caseOf(
    "full-width",
    <div className="w-72">
      <SplitButtonTested className="w-full" variant="primary">
        {LABEL}
      </SplitButtonTested>
    </div>,
  ),
];

export { cases };
