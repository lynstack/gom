import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { dataAttributesOf } from "./data-attributes.ts";

describe("the data attributes of a component's props", () => {
  it("keeps each prop whose name starts with data-, and no other", () => {
    expect(
      dataAttributesOf({
        "aria-label": "Tên",
        "data-testid": "lưu",
        "data-x": 2,
        dataset: "x",
        id: "a",
      }),
    ).toStrictEqual({ "data-testid": "lưu", "data-x": 2 });
  });

  it("gives nothing for props that hold none", () => {
    expect(dataAttributesOf({ label: "Tên" })).toStrictEqual({});
  });

  it("is overridden by what a component writes after it", () => {
    const { container } = render(
      <span
        {...dataAttributesOf({ "data-part": "x", "data-testid": "y" })}
        data-part="root"
      />,
    );
    const root = container.querySelector("span");

    expect(root?.dataset["part"]).toBe("root");
    expect(root?.dataset["testid"]).toBe("y");
  });
});
