import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { QrCode } from "@lynstack/gom-react/qr-code";
import { QrCodeALink } from "./examples/a-link.tsx";
import { QrCodeAlone } from "./examples/alone.tsx";
import { QrCodeSmall } from "./examples/small.tsx";

const cases: Cases = [
  exampleOf("a-link", <QrCodeALink />),
  exampleOf("small", <QrCodeSmall />),
  exampleOf("alone", <QrCodeAlone />),
  caseOf(
    "accents",
    <QrCode label="Mã QR của ghi chú Ễ Ỗ Ự" value="Ghi chú Ễ Ỗ Ự" />,
  ),
];

export { cases };
