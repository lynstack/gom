import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import { ProgressBarAlone } from "./examples/alone.tsx";
import { ProgressBarChanging } from "./progress-bar-changing.cases.tsx";
import { ProgressBarPaused } from "./examples/paused.tsx";
import { ProgressBarUploading } from "./examples/uploading.tsx";

const cases: Cases = [
  exampleOf("uploading", <ProgressBarUploading />),
  exampleOf("paused", <ProgressBarPaused />),
  exampleOf("alone", <ProgressBarAlone />),
  caseOf(
    "values",
    <div className="grid w-full max-w-80 gap-4">
      <ProgressBar label="Chưa bắt đầu" value={0} />
      <ProgressBar label="Mới bắt đầu" value={1} />
      <ProgressBar label="Được một nửa" value={50} />
      <ProgressBar label="Gần xong" value={99} />
      <ProgressBar label="Đã xong" value={100} />
    </div>,
  ),
  caseOf(
    "on-a-card",
    <div className="grid w-full max-w-80 gap-4 rounded-xl border border-border bg-card p-4">
      <ProgressBar label="Đang tải lên" value={62} />
      <ProgressBar label="Đang chờ nối lại" value={35} variant="neutral" />
    </div>,
  ),
  caseOf("changing", <ProgressBarChanging />),
];

export { cases };
