import { QrCode } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** A link to open on a phone, with the same link in text under it. */
function QrCodeALink(): ReactNode {
  return (
    <div className="grid justify-items-center gap-3 text-sm">
      <p className="font-medium">Scan to open on another device</p>
      <QrCode
        label="QR code of the link to this note"
        value="https://notes.example/n/quiet-river-42"
      />
      <a className="text-primary underline" href="#link">
        notes.example/n/quiet-river-42
      </a>
    </div>
  );
}

export { QrCodeALink };
