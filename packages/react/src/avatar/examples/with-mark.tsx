import type { ReactElement, ReactNode } from "react";
import { Avatar } from "@lynstack/gom-react/avatar";

/** A presence dot of your own, with a border in the color of the card behind it. */
function hereMark(): ReactElement {
  return (
    <span className="size-2.5 rounded-full border-2 border-card bg-primary" />
  );
}

/** The mark shows that someone is online, and the text next to the avatar says it too. */
function AvatarWithMark(): ReactNode {
  return (
    <p className="flex items-center gap-4 text-sm">
      <Avatar identity={5} initials="HV" mark={hereMark()} size="lg" />
      <span className="grid">
        <span className="font-medium">Hoa Vu</span>
        <span className="text-muted-foreground">Here now</span>
      </span>
    </p>
  );
}

export { AvatarWithMark };
