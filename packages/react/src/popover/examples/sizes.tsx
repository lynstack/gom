import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { PopoverSize } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** Each size, with the label of the button that opens a popover of that size. */
const SIZES: readonly (readonly [PopoverSize, string])[] = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
];

/** A popover at each size: `sm` for a few words, `md` for a field or a few controls, `lg` for content that needs room. */
function PopoverSizes(): ReactNode {
  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map(([size, words]: readonly [PopoverSize, string]) => (
        <Popover
          key={size}
          size={size}
          title="Reading speed"
          trigger={<Button variant="outline">{words}</Button>}
        >
          <p>The voice reads at the speed you last chose.</p>
        </Popover>
      ))}
    </div>
  );
}

export { PopoverSizes };
