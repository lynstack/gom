import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { CancelsInside } from "#src/shared/cancels-inside.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { SheetKeptOpen } from "./examples/kept-open.tsx";
import { SheetList } from "./examples/list.tsx";
import { SheetLongBody } from "./examples/long-body.tsx";
import { SheetLongForm } from "./examples/long-form.tsx";
import { SheetLongList } from "./examples/long-list.tsx";

const cases: Cases = [
  exampleOf("list", <SheetList />),
  exampleOf("long-list", <SheetLongList />),
  caseOf("long-body", <SheetLongBody />),
  exampleOf("long-form", <SheetLongForm />),
  caseOf("kept-open", <SheetKeptOpen />),
  caseOf("cancels-inside", <CancelsInside body={SheetBody} overlay={Sheet} />),
];

export { cases };
