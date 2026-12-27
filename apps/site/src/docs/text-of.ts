import type { ReactNode } from "react";
import { isValidElement } from "react";

/** What an element holds, when it holds anything. */
interface WithChildren {
  readonly children?: ReactNode;
}

/** The words that `node` draws, without its markup. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map((one: ReactNode) => textOf(one)).join("");
  }
  return isValidElement<WithChildren>(node) ? textOf(node.props.children) : "";
}

export { textOf };
