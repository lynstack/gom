"use client";

import type { QrCodePart, QrCodeSize } from "@lynstack/gom-core/qr-code";
import type { ReactElement, ReactNode, Ref } from "react";
import { QrCode as ArkQrCode } from "@ark-ui/react/qr-code";
import { qrCodeRecipe } from "@lynstack/gom-core/qr-code";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a QrCode: what it holds, its accessible name and its size. */
interface QrCodeProps extends DataAttributes {
  /**
   * What a scanner reads: most often a full URL, with `https://`. The
   * shorter it is, the larger the modules, and the easier to scan.
   */
  readonly value: string;
  /**
   * The accessible name: what the code opens, such as "QR code of this
   * page's link". It is not shown.
   */
  readonly label: string;
  /**
   * The side of the square: 96 or 208 px. Use `sm` for a short value
   * only: a code of a long one is hard to scan at 96 px.
   *
   * @default "md"
   */
  readonly size?: QrCodeSize | undefined;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, the library generates one. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * How a code is written: it is read with 15% of it hidden, and has the
 * quiet zone of 4 modules around it that the standard asks for.
 */
const ENCODING = { border: 4, ecc: "M" } as const;

/** The drawing of the code, in the classes of its parts. */
function drawingIn(
  classNames: Readonly<Record<QrCodePart, string>>,
): ReactElement {
  return (
    <ArkQrCode.Frame className={classNames.frame}>
      <ArkQrCode.Pattern className={classNames.pattern} />
    </ArkQrCode.Frame>
  );
}

/**
 * A QR code, dark on light in every theme. Show what it holds in text
 * too, or a button that copies it: the user may be on the only device
 * they have.
 */
function QrCode(props: QrCodeProps): ReactNode {
  const { id } = props;
  const classNames = qrCodeRecipe({
    classNames: { root: props.className },
    size: props.size,
  });
  return (
    <ArkQrCode.Root
      aria-label={props.label}
      asChild
      className={classNames.root}
      encoding={ENCODING}
      ids={id === undefined ? undefined : { root: id }}
      ref={props.ref}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An `<img>` cannot hold the drawing, an `<svg>` in the page, and `img` is the role ARIA has for one.
      role="img"
      value={props.value}
    >
      <PartRoot app={dataAttributesOf(props)}>{drawingIn(classNames)}</PartRoot>
    </ArkQrCode.Root>
  );
}

export { QrCode };
export type { QrCodeProps };
