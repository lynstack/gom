"use client";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { SearchFieldBusy } from "./examples/busy.tsx";
import { SearchFieldFiltersAList } from "./examples/filters-a-list.tsx";
import { SearchFieldFromAServer } from "./examples/from-a-server.tsx";
import { SearchFieldInAForm } from "./examples/in-a-form.tsx";
import { SearchFieldInAToolbar } from "./examples/in-a-toolbar.tsx";
import type { SearchFieldSize } from "@lynstack/gom-react/search-field";
import { useState } from "react";

/** A search field that an app holds, as every app does: it shows what a person types. */
function Held(props: {
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly holds?: string;
  readonly label: string;
  readonly placeholder?: string;
  readonly size?: SearchFieldSize;
}): ReactNode {
  const [value, setValue] = useState(props.holds ?? "");
  return (
    <SearchField
      busy={props.busy}
      disabled={props.disabled}
      label={props.label}
      onValueChange={setValue}
      placeholder={props.placeholder}
      size={props.size}
      value={value}
    />
  );
}

/** A column as wide as a form on a phone, which a search field fills. */
const COLUMN = "grid w-full max-w-80 gap-4";

const cases: Cases = [
  exampleOf("filters-a-list", <SearchFieldFiltersAList />),
  exampleOf("in-a-toolbar", <SearchFieldInAToolbar />),
  exampleOf("from-a-server", <SearchFieldFromAServer />),
  exampleOf("busy", <SearchFieldBusy />),
  exampleOf("in-a-form", <SearchFieldInAForm />),
  caseOf(
    "sizes",
    <div className={COLUMN}>
      <Held label="Tìm khách" placeholder="Tên khách" size="compact" />
      <Held label="Tìm đơn" placeholder="Mã đơn" />
    </div>,
  ),
  caseOf(
    "filled",
    <div className={COLUMN}>
      <Held holds="Ánh Tuyết" label="Tìm khách" />
    </div>,
  ),
  caseOf(
    "busy-long",
    <div className={COLUMN}>
      <Held busy holds="Ánh Tuyết" label="Tìm khách" />
      <Held
        busy
        holds="Nguyễn Thị Ánh Tuyết ở phường Trúc Bạch"
        label="Tìm đơn"
        size="compact"
      />
    </div>,
  ),
  caseOf(
    "disabled",
    <div className={COLUMN}>
      <Held disabled label="Tìm khách" placeholder="Chưa có khách nào" />
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <div className={COLUMN}>
      <Held holds="ẤỄỖỰ ấễỗự: NGUYỄN" label="Tìm theo chữ hoa" />
      <Held
        label="Tìm theo họ tên"
        placeholder="ĐỖ QUYÊN: ẤỄỖỰ"
        size="compact"
      />
    </div>,
  ),
];

export { cases };
