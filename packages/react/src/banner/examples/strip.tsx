import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** A strip under the header of a page, for a message about the whole page. */
function BannerStrip(): ReactNode {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background text-sm">
      <div className="border-b border-border bg-card px-4 py-3.5 font-semibold text-card-foreground">
        Meeting notes
      </div>
      <Banner
        actions={
          <Button size="sm" variant="outline">
            Upgrade
          </Button>
        }
        layout="strip"
        variant="warning"
      >
        You have used 90% of your storage.
      </Banner>
      <p className="p-4 text-muted-foreground">The page starts here.</p>
    </div>
  );
}

export { BannerStrip };
