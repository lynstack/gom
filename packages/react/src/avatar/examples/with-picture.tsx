import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** An inline image, so that the example needs no file. Your app passes the URL of its own. */
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23cde'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23468'/%3E%3Cpath d='M1 8a3 2.5 0 0 1 6 0' fill='%23468'/%3E%3C/svg%3E";

/** A URL that holds no image, as when an image has been removed. */
const GONE = "data:image/png,";

/** An image replaces the initials once it has loaded, and one that fails to load leaves them in place. */
function AvatarWithPicture(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
      <p className="flex items-center gap-2.5">
        <Avatar identity={1} initials="LN" size="lg" src={PICTURE} />
        Linh Nguyen
      </p>
      <p className="flex items-center gap-2.5">
        <Avatar identity={3} initials="TP" size="lg" src={GONE} />
        Tam Pham
      </p>
    </div>
  );
}

export { AvatarWithPicture };
