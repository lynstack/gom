import type { ReactElement, ReactNode } from "react";
import { Banner } from "@lynstack/gom-react/banner";

/** A lock, your own icon, in place of the icon of the variant. */
function lockIcon(): ReactElement {
  return (
    <svg
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <rect height="7.75" rx="2" width="11.5" x="4.25" y="9" />
      <path d="M7 9V6.75a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

/** A banner with your own icon: its text carries the meaning of the icon. */
function BannerWithIcon(): ReactNode {
  return (
    <Banner className="w-full max-w-xl" icon={lockIcon()} title="Encrypted">
      Only people who have the passphrase can read this note.
    </Banner>
  );
}

export { BannerWithIcon };
