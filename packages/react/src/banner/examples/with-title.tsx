import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";

/** A title over a message of more than one sentence. */
function BannerWithTitle(): ReactNode {
  return (
    <Banner
      className="w-full max-w-xl"
      title="The link expires soon"
      variant="warning"
    >
      This shared link stops working in 2 days. People who have it will no
      longer be able to open the note.
    </Banner>
  );
}

export { BannerWithTitle };
