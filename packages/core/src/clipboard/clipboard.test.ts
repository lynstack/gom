import { describe, expect, it, vi } from "vitest";

import { copyText } from "./clipboard.ts";

type Write = (items: readonly Item[]) => Promise<void>;
type WriteText = (text: string) => Promise<void>;

/** What stands for a ClipboardItem of the browser: it holds what it was given. */
class Item {
  public readonly holds: Readonly<Record<string, Promise<Blob>>>;

  public constructor(holds: Readonly<Record<string, Promise<Blob>>>) {
    this.holds = holds;
  }
}

/** A page with a clipboard, which takes what is written to it. */
function clipboard(): {
  readonly write: ReturnType<typeof vi.fn<Write>>;
  readonly writeText: ReturnType<typeof vi.fn<WriteText>>;
} {
  const held = {
    write: vi.fn<Write>(async (items: readonly Item[]) => {
      await Promise.all(
        items.flatMap((item: Item) => Object.values(item.holds)),
      );
    }),
    writeText: vi.fn<WriteText>(async () => {
      await Promise.resolve();
    }),
  };
  vi.stubGlobal("navigator", { clipboard: held });
  vi.stubGlobal("ClipboardItem", Item);
  return held;
}

describe(copyText, () => {
  it("writes a text at hand as it is, and answers that it did", async () => {
    expect.assertions(2);

    const { writeText } = clipboard();

    await expect(copyText("Ễnh ương")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledExactlyOnceWith("Ễnh ương");
  });

  it("hands over a text that is on its way before it arrives, which Safari asks for", async () => {
    expect.assertions(4);

    const { write, writeText } = clipboard();

    // Nothing is waited for between the call and what is asked here.
    const copied = copyText(Promise.resolve("một đường dẫn"));

    expect(write).toHaveBeenCalledOnce();
    await expect(copied).resolves.toBe(true);

    const blob = await write.mock.calls[0]?.[0][0]?.holds["text/plain"];

    await expect(blob?.text()).resolves.toBe("một đường dẫn");
    expect(writeText).not.toHaveBeenCalled();
  });

  it("waits for the text where the browser cannot be handed one that is on its way", async () => {
    expect.assertions(2);

    const { writeText } = clipboard();
    vi.stubGlobal("ClipboardItem", "none");

    await expect(copyText(Promise.resolve("một đường dẫn"))).resolves.toBe(
      true,
    );
    expect(writeText).toHaveBeenCalledExactlyOnceWith("một đường dẫn");
  });

  it("answers that it did not when the browser refuses", async () => {
    expect.assertions(1);

    const { writeText } = clipboard();
    writeText.mockRejectedValue(new Error("Write permission denied."));

    await expect(copyText("một đường dẫn")).resolves.toBe(false);
  });

  it("answers that it did not when the text does not arrive", async () => {
    expect.assertions(1);

    clipboard();
    const failing = Promise.reject<string>(new Error("The server is down."));

    await expect(copyText(failing)).resolves.toBe(false);
  });

  it("answers that it did not where the page has no clipboard, as one that is not served over HTTPS", async () => {
    expect.assertions(1);

    vi.stubGlobal("navigator", {});

    await expect(copyText("một đường dẫn")).resolves.toBe(false);
  });
});
