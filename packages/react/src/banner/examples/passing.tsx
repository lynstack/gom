import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";

/** What not to do: a short-lived confirmation in a banner. It pushes the page down, and stays there. */
function BannerPassing(): ReactNode {
  return (
    <Banner className="w-full max-w-xl" variant="success">
      Copied
    </Banner>
  );
}

export { BannerPassing };
