import { describe, expect, it } from "vitest";
import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { useEffect } from "react";

import { useTakenOver } from "./taken-over.ts";

type Tell = (takenOver: boolean) => void;

/** Tells `onDrawn` what each of its effects is told, in their order. */
function Told(props: { readonly onDrawn: Tell }): ReactNode {
  const { onDrawn } = props;
  const takenOver = useTakenOver();
  useEffect(() => {
    onDrawn(takenOver);
  }, [onDrawn, takenOver]);
  return <p>{String(takenOver)}</p>;
}

/** What `Told` was told, and the function that it tells. */
function listener(): {
  readonly seen: readonly boolean[];
  readonly tell: Tell;
} {
  const seen: boolean[] = [];
  return {
    seen,
    tell: (takenOver: boolean): void => {
      seen.push(takenOver);
    },
  };
}

describe(useTakenOver, () => {
  it("is false of what the browser draws by itself", () => {
    const { seen, tell } = listener();

    render(<Told onDrawn={tell} />);

    expect(seen).toStrictEqual([false]);
  });

  it("is true on a server", () => {
    const { tell } = listener();

    expect(renderToString(<Told onDrawn={tell} />)).toBe("<p>true</p>");
  });

  it("is true of the draw that takes over what a server drew, then false at once", () => {
    const { seen, tell } = listener();
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Told onDrawn={tell} />);
    document.body.append(container);

    render(<Told onDrawn={tell} />, { container, hydrate: true });

    expect(seen).toStrictEqual([true, false]);
    expect(container).toHaveTextContent("false");
  });
});
