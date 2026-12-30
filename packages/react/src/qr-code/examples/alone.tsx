import { QrCode } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** Not to do: a code with no text. Nobody knows what it opens, and a user on their only device cannot open it. */
function QrCodeAlone(): ReactNode {
  return (
    <QrCode
      label="QR code of the link to this note"
      value="https://notes.example/n/quiet-river-42"
    />
  );
}

export { QrCodeAlone };
