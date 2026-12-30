import { QrCode } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** A small code beside its text: its value is short, so its modules are still large enough to scan. */
function QrCodeSmall(): ReactNode {
  return (
    <div className="flex items-center gap-4 text-sm">
      <QrCode
        label="QR code of the app's page"
        size="sm"
        value="https://notes.example/app"
      />
      <p>
        Get the app: scan the code, or open{" "}
        <span className="font-medium">notes.example/app</span>
      </p>
    </div>
  );
}

export { QrCodeSmall };
