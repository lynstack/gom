import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** Each padding: 16 px by default, 12 px for a card among many, and none for content that reaches the border. */
function CardPadding(): ReactNode {
  return (
    <div className="grid w-full max-w-96 gap-3 text-sm">
      <Card>16 px of room, when no padding is named.</Card>
      <Card padding="sm">12 px of room, for a card among many.</Card>
      <Card padding="none">No room: what it holds reaches its edge.</Card>
    </div>
  );
}

export { CardPadding };
