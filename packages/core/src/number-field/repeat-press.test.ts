import { describe, expect, it, vi } from "vitest";
import { repeatPress } from "./repeat-press.ts";

/** The main button of a mouse, or a finger. */
const MAIN = { button: 0 };

/** A click by a pointer, and one by a key or by a screen reader. */
const POINTED = { detail: 1 };
const KEYED = { detail: 0 };

/** What a press runs, on a clock that the test moves. It always has something left to do. */
function acting(): ReturnType<typeof vi.fn<() => boolean>> {
  vi.useFakeTimers();
  return vi.fn<() => boolean>(() => true);
}

describe(repeatPress, () => {
  it("runs once for a press that is let go at once", () => {
    const act = acting();
    const press = repeatPress(act);

    press.start(MAIN);
    vi.advanceTimersByTime(100);
    press.stop();
    press.click(POINTED);
    vi.advanceTimersByTime(1000);

    expect(act).toHaveBeenCalledOnce();
  });

  it("runs after 400 ms of a hold, then every 70 ms, and not once more for the click that ends it", () => {
    const act = acting();
    const press = repeatPress(act);

    press.start(MAIN);
    vi.advanceTimersByTime(399);

    expect(act).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(act).toHaveBeenCalledOnce();

    vi.advanceTimersByTime(140);

    expect(act).toHaveBeenCalledTimes(3);

    press.stop();
    press.click(POINTED);
    vi.advanceTimersByTime(1000);

    expect(act).toHaveBeenCalledTimes(3);
  });

  it("stops by itself where there is nothing left to do", () => {
    const act = acting().mockReturnValueOnce(true).mockReturnValueOnce(false);
    const press = repeatPress(act);

    press.start(MAIN);
    vi.advanceTimersByTime(5000);

    expect(act).toHaveBeenCalledTimes(2);
  });

  it("runs for a press of a key after a hold whose pointer left the button", () => {
    const act = acting();
    const press = repeatPress(act);

    press.start(MAIN);
    vi.advanceTimersByTime(400);
    press.stop();
    press.click(KEYED);

    expect(act).toHaveBeenCalledTimes(2);
  });

  it("does not repeat for another button of the mouse", () => {
    const act = acting();
    const press = repeatPress(act);

    press.start({ button: 2 });
    vi.advanceTimersByTime(1000);

    expect(act).not.toHaveBeenCalled();
  });
});
