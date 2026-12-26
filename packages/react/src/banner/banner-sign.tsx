import type { BannerVariant } from "@lynstack/gom-core/banner";
import type { ReactNode } from "react";

/** The shape of each variant's sign, drawn on 20 px: an "i" in a circle, a check in a circle, a "!" in a triangle, a "!" in an octagon. */
const SHAPES: Readonly<Record<BannerVariant, ReactNode>> = {
  destructive: (
    <>
      <path d="M7 2.75h6L17.25 7v6L13 17.25H7L2.75 13V7L7 2.75Z" />
      <path d="M10 6.5v4M10 13.5v.01" />
    </>
  ),
  neutral: (
    <>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 9.5v4M10 6.5v.01" />
    </>
  ),
  success: (
    <>
      <circle cx="10" cy="10" r="7.25" />
      <path d="m6.75 10.25 2.25 2.25 4.25-4.75" />
    </>
  ),
  warning: (
    <>
      <path d="M10 3.25 17.5 16.25h-15L10 3.25Z" />
      <path d="M10 8.25v3.5M10 14v.01" />
    </>
  ),
};

/**
 * The sign of a banner's variant, 20 px: one shape for each, so that a
 * banner is told from another without its color. It is a shape alone,
 * which what holds it hides from screen readers.
 */
function BannerSign(props: { readonly variant: BannerVariant }): ReactNode {
  return (
    <svg
      data-sign={props.variant}
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
      width="20"
    >
      {SHAPES[props.variant]}
    </svg>
  );
}

export { BannerSign };
