"use client";

import {
  Shown,
  inAPage,
  longWord,
  stackedAccents,
  titleAlone,
  twoActions,
} from "./status-screen-shown.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { Appears } from "./status-screen-appears.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { StatusScreenDeadEnd } from "./examples/dead-end.tsx";
import { StatusScreenFailed } from "./examples/failed.tsx";
import { StatusScreenKept } from "./examples/kept.tsx";
import { StatusScreenLocked } from "./examples/locked.tsx";
import { StatusScreenNotFound } from "./examples/not-found.tsx";

const cases: Cases = [
  exampleOf("not-found", <StatusScreenNotFound />),
  exampleOf("failed", <StatusScreenFailed />),
  exampleOf("locked", <StatusScreenLocked />),
  exampleOf("kept", <StatusScreenKept />),
  caseOf("neutral", <Shown variant="neutral" />),
  caseOf("primary", <Shown variant="primary" />),
  caseOf("destructive", <Shown variant="destructive" />),
  caseOf("title-alone", titleAlone()),
  caseOf("two-actions", twoActions()),
  caseOf("stacked-accents", stackedAccents()),
  caseOf("long-word", longWord()),
  caseOf("in-a-page", inAPage()),
  caseOf("appears", <Appears />),
  caseOf("appears-under-a-header", <Appears under />),
  exampleOf("dead-end", <StatusScreenDeadEnd />),
];

export { cases };
