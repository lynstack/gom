import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";

/** Each variant, which sets the meaning of the message. */
function BannerVariants(): ReactNode {
  return (
    <div className="grid w-full max-w-xl gap-3">
      <Banner>You are viewing the version of March 12.</Banner>
      <Banner variant="success">The invitation was sent to 3 people.</Banner>
      <Banner variant="warning">You have used 90% of your storage.</Banner>
      <Banner variant="destructive">
        This file was deleted from the server.
      </Banner>
    </div>
  );
}

export { BannerVariants };
