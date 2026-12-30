"use client";

import {
  accents,
  buttons,
  full,
  long,
  rows,
} from "./file-upload-rows.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { FileUploadAttachments } from "./examples/attachments.tsx";
import { FileUploadDrawn } from "./file-upload-drawn.cases.tsx";
import { FileUploadDropAnywhere } from "./examples/drop-anywhere.tsx";
import { FileUploadFiles } from "./examples/files.tsx";
import { FileUploadFromButton } from "./examples/button.tsx";
import { FileUploadHeld } from "./file-upload-held.cases.tsx";
import { FileUploadOneFile } from "./examples/one-file.tsx";
import { FileUploadVagueError } from "./examples/vague-error.tsx";

/** A column as wide as a form. */
const COLUMN = "grid w-full max-w-md gap-6";

const cases: Cases = [
  exampleOf("attachments", <FileUploadAttachments />),
  exampleOf("files", <FileUploadFiles />),
  exampleOf("one-file", <FileUploadOneFile />),
  exampleOf("button", <FileUploadFromButton />),
  exampleOf("drop-anywhere", <FileUploadDropAnywhere />),
  exampleOf("vague-error", <FileUploadVagueError />),
  caseOf(
    "sizes",
    <div className={COLUMN}>
      <FileUploadDrawn label="Cỡ md" />
      <FileUploadDrawn label="Cỡ sm" size="sm" />
    </div>,
  ),
  caseOf(
    "invalid",
    <div className={COLUMN}>
      <FileUploadDrawn
        error="anh-bia.png không phải là PDF."
        label="Hợp đồng"
      />
    </div>,
  ),
  caseOf("off", <div className={COLUMN}>{full}</div>),
  caseOf(
    "label-hidden",
    <div className={COLUMN}>
      <FileUploadDrawn labelHidden />
    </div>,
  ),
  caseOf("rows", <div className={COLUMN}>{rows}</div>),
  caseOf("stacked-accents", <div className={COLUMN}>{accents}</div>),
  caseOf("long-words", <div className="grid w-full max-w-64">{long}</div>),
  caseOf("held", <FileUploadHeld multiple />),
  caseOf("held-one", <FileUploadHeld />),
  caseOf("buttons", buttons),
];

export { cases };
