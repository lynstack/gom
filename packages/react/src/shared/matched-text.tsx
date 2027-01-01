import type { LabelPart } from "@lynstack/gom-core/text-match";
import type { ReactNode } from "react";
import { partsOf } from "@lynstack/gom-core/text-match";

/** The label of an item of a list that is searched, with what the user typed marked in it. */
function MatchedText(props: {
  /** The classes of what is marked. */
  readonly className: string;
  readonly query: string;
  readonly text: string;
}): ReactNode {
  return partsOf(props.text, props.query).map((part: LabelPart) =>
    part.matched ? (
      <mark className={props.className} data-part="item-match" key={part.at}>
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  );
}

export { MatchedText };
