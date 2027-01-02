"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import { QrCode } from "@lynstack/gom-react/qr-code";
import type { QrCodeSize } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** The props of a QR code that its playground sets. */
type Shown = Readonly<{
  label: string;
  size: QrCodeSize;
  value: string;
}>;

const OPENS: Shown = {
  label: "QR code of the link to this note",
  size: "md",
  value: "https://notes.example/n/quiet-river-42",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, size, value } = props.shown;
  return <QrCode label={label} size={size} value={value} />;
}

/** The playground of QrCode. */
function QrCodePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="QrCode"
    />
  );
}

export { QrCodePlayground };
