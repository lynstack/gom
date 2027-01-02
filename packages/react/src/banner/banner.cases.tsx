"use client";

import {
  Shown,
  atLoad,
  inACard,
  longWord,
  stackedAccents,
  stripInColumn,
  threeActions,
  threeActionsInACard,
  twoActions,
} from "./banner-shown.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { withAction, withActions } from "./banner-actions.cases.tsx";
import { BannerAnnounced } from "./examples/announced.tsx";
import { BannerClosed } from "./examples/closed.tsx";
import { BannerPassing } from "./examples/passing.tsx";
import { BannerStrip } from "./examples/strip.tsx";
import { BannerVariants } from "./examples/variants.tsx";
import { BannerWithIcon } from "./examples/with-icon.tsx";
import { BannerWithTitle } from "./examples/with-title.tsx";
import type { Cases } from "#src/shared/cases.ts";

const cases: Cases = [
  exampleOf("variants", <BannerVariants />),
  exampleOf("with-title", <BannerWithTitle />),
  exampleOf("with-action", withAction),
  exampleOf("with-actions", withActions),
  exampleOf("closed", <BannerClosed />),
  exampleOf("strip", <BannerStrip />),
  exampleOf("with-icon", <BannerWithIcon />),
  exampleOf("announced", <BannerAnnounced />),
  caseOf("neutral", <Shown variant="neutral" />),
  caseOf("success", <Shown variant="success" />),
  caseOf("warning", <Shown variant="warning" />),
  caseOf("destructive", <Shown variant="destructive" />),
  caseOf("strip-neutral", <Shown layout="strip" variant="neutral" />),
  caseOf("strip-success", <Shown layout="strip" variant="success" />),
  caseOf("strip-warning", <Shown layout="strip" variant="warning" />),
  caseOf("strip-destructive", <Shown layout="strip" variant="destructive" />),
  caseOf("strip-in-column", stripInColumn()),
  caseOf("stacked-accents", stackedAccents()),
  caseOf("long-word", longWord()),
  caseOf("in-a-card", inACard()),
  caseOf("two-actions", twoActions()),
  caseOf("three-actions", threeActions()),
  caseOf("three-actions-in-a-card", threeActionsInACard()),
  caseOf("announced-at-load", atLoad()),
  exampleOf("passing", <BannerPassing />),
];

export { cases };
