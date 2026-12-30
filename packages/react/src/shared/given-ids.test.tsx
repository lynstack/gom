import { createGivenIds, useGivenId, useGivenIds } from "./given-ids.ts";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { use } from "react";

const Ids = createGivenIds();

/** A part that gives its own id, or none, and draws nothing. */
function Part(props: { readonly id?: string | undefined }): ReactNode {
  useGivenId(use(Ids), "phần", props.id);
  return undefined;
}

/** What names the id given to its part, drawn before that part is. */
function Whole(props: { readonly children?: ReactNode }): ReactNode {
  const ids = useGivenIds();
  return (
    <Ids value={ids}>
      <output>{ids.idOf("phần") ?? "chưa có"}</output>
      {props.children}
    </Ids>
  );
}

/** What the whole names. */
function named(): string | null {
  return screen.getByRole("status").textContent;
}

describe(useGivenId, () => {
  it("reaches what was drawn before its part, and changes and leaves with the id", () => {
    const { rerender } = render(
      <Whole>
        <Part id="của-app" />
      </Whole>,
    );

    expect(named()).toBe("của-app");

    rerender(
      <Whole>
        <Part id="khác" />
      </Whole>,
    );

    expect(named()).toBe("khác");

    rerender(
      <Whole>
        <Part />
      </Whole>,
    );

    expect(named()).toBe("chưa có");
  });

  it("keeps the ids of one whole from another", () => {
    render(
      <>
        <Whole>
          <Part id="của-app" />
        </Whole>
        <Whole />
      </>,
    );

    expect(
      screen.getAllByRole("status").map((whole: Element) => whole.textContent),
    ).toStrictEqual(["của-app", "chưa có"]);
  });
});
