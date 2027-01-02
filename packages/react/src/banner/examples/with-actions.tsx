import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** A banner with two ways forward: the buttons are in a fragment, in the order they show. */
function BannerWithActions(): ReactNode {
  return (
    <Banner
      actions={
        <>
          <Button size="sm" variant="outline">
            Try again
          </Button>
          <Button size="sm" variant="outline">
            Copy their text
          </Button>
        </>
      }
      className="w-full max-w-xl"
      title="3 notes are waiting"
      variant="warning"
    >
      They could not be added to this page.
    </Banner>
  );
}

export { BannerWithActions };
