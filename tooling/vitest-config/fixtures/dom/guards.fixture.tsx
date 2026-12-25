import { act, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { type ReactNode, useState } from "react";

import { filesSeen } from "../files-seen.ts";
import { setupUser } from "../../user.ts";

const SAVE_MS = 1000;
const seen = filesSeen();

test(`passes: is file ${String(seen)} of its page`, () => {
  expect(seen).toBeGreaterThan(0);
});

/** Says that it saved, a while after the press. */
function SaveButton(): ReactNode {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setTimeout(() => {
            setSaved(true);
          }, SAVE_MS);
        }}
      >
        Lưu
      </button>
      <p role="status">{saved ? "Đã lưu" : ""}</p>
    </>
  );
}

let count: (next: number) => void = () => {};

function Counter(): ReactNode {
  const [value, setValue] = useState(0);
  count = setValue;
  return <output>{value}</output>;
}

describe("a test in a page", () => {
  test("passes: finds a button by its role and name", () => {
    render(<SaveButton />);
    expect(screen.getByRole("button", { name: "Lưu" })).toBeInTheDocument();
  });

  test("passes: has what jsdom has no layout for", () => {
    expect(new ResizeObserver(() => {})).toBeInstanceOf(ResizeObserver);
    expect(matchMedia("(pointer: coarse)").matches).toBe(false);
  });

  test("passes: a person's waits advance the faked clock", async () => {
    vi.useFakeTimers();
    const user = setupUser();
    render(<SaveButton />);

    await user.click(screen.getByRole("button", { name: "Lưu" }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    act(() => {
      vi.advanceTimersByTime(SAVE_MS);
    });

    expect(screen.getByRole("status")).toHaveTextContent("Đã lưu");
  });

  test("fails: changes state outside act", () => {
    render(<Counter />);
    count(1);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  test("fails: reaches for the network", () => {
    const request = new XMLHttpRequest();
    expect(request).toBeDefined();
  });

  test("fails: has no assertion", () => {
    render(<SaveButton />);
  });
});

// In this order: the second test is the one after a page was left.
describe("what a test leaves in the page", { shuffle: false }, () => {
  test("passes: renders, stores and marks the document", () => {
    render(<SaveButton />);
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");
    expect(document.body).not.toBeEmptyDOMElement();
  });

  test("passes: starts on an empty page", () => {
    expect(document.body).toBeEmptyDOMElement();
    expect(localStorage.getItem("theme")).toBeNull();
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
