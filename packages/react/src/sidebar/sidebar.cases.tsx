import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SidebarActions } from "./examples/actions.tsx";
import { SidebarApp } from "./examples/app.tsx";
import { SidebarOwnButton } from "./examples/own-button.tsx";
import { Studio } from "./sidebar-studio.cases.tsx";

const cases: Cases = [
  exampleOf("app", <SidebarApp />),
  exampleOf("own-button", <SidebarOwnButton />),
  exampleOf("actions", <SidebarActions />),
  caseOf("open-page", <Studio label="Xưởng đang mở" page="#viec" />),
  caseOf("page-in-submenu", <Studio label="Xưởng men" page="#men-ran" />),
  caseOf(
    "folded",
    <Studio label="Xưởng khép" page="#men-ran" unfolded={false} />,
  ),
  caseOf(
    "collapsed",
    <Studio collapsed label="Xưởng thu gọn" page="#men-ran" />,
  ),
  caseOf("scrolls", <Studio label="Xưởng dài" more={20} page="#viec" />),
];

export { cases };
