import {
  FileUpload,
  FileUploadButton,
  FileUploadItem,
  fileUploadRecipe,
} from "./file-upload.entry.ts";
import type {
  FileUploadItemProps,
  FileUploadProps,
} from "./file-upload.entry.ts";
import { createElement, createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Button } from "#src/button/button.entry.ts";
import type { ReactNode } from "react";
import { setupUser } from "@gom/vitest-config/user";
import { unnamedParts } from "#src/shared/unnamed-parts.ts";

type OnFilesReject = FileUploadProps["onFilesReject"];
type OnFilesSelect = FileUploadProps["onFilesSelect"];

// Where the window of files opens, what a drag looks like and what a copy
// holds are the browser's own, and are tested in one
// (`apps/site/browser/file-upload.test.ts`).

const PDF = new File(["pdf"], "bao-cao.pdf", { type: "application/pdf" });
const PNG = new File(["png"], "anh.png", { type: "image/png" });

/** A file upload with the words of an app, with what a test gives it over that. */
function drawn(given: Partial<FileUploadProps> = {}): ReactNode {
  return createElement(FileUpload, {
    action: "Chọn tệp",
    label: "Tệp đính kèm",
    onFilesReject: vi.fn<OnFilesReject>(),
    onFilesSelect: vi.fn<OnFilesSelect>(),
    ...given,
  });
}

/** The native input, by its accessible name. */
function input(): HTMLInputElement {
  return screen.getByLabelText<HTMLInputElement>("Tệp đính kèm Chọn tệp");
}

/** The part of the component that the page names `name`. */
function part(name: string): HTMLElement {
  const found = document.querySelector<HTMLElement>(`[data-part="${name}"]`);
  if (found === null) {
    throw new Error(`The page has no part ${name}.`);
  }
  return found;
}

/** A drag of `files`, as a browser hands it on. */
function carrying(...files: readonly Readonly<File>[]): object {
  return { dataTransfer: { files, types: ["Files"] } };
}

/** An app that holds two files, each with a button that removes it, and takes no other while it has both. */
function Removes(): ReactNode {
  const [names, setNames] = useState(["mot.pdf", "hai.pdf"]);
  return (
    <FileUpload
      action="Chọn tệp"
      disabled={names.length > 1}
      label="Tệp đính kèm"
      onFilesReject={vi.fn<OnFilesReject>()}
      onFilesSelect={vi.fn<OnFilesSelect>()}
    >
      {names.map((name: string) => (
        <FileUploadItem
          actions={
            <Button
              onClick={() => {
                setNames(names.filter((one: string) => one !== name));
              }}
            >
              Xóa {name}
            </Button>
          }
          key={name}
          name={name}
        />
      ))}
    </FileUpload>
  );
}

/** A file upload with the files `names`, each with a button that removes it. */
function listed(...names: readonly string[]): ReactNode {
  return drawn({
    children: names.map((name: string) => (
      <FileUploadItem
        actions={<Button>Xóa {name}</Button>}
        key={name}
        name={name}
      />
    )),
  });
}

/** The input that a FileUploadButton opens, which only a script reaches. */
function hidden(): HTMLInputElement {
  const found = document.querySelector<HTMLInputElement>("input[type=file]");
  if (found === null) {
    throw new Error("The button has no input.");
  }
  return found;
}

describe(FileUpload, () => {
  it("is a file input named by its label and its action, and described by its limits, then its error", () => {
    render(drawn({ description: "PDF, tối đa 20 MB.", error: "Tệp quá lớn." }));

    expect(input()).toHaveAttribute("type", "file");
    expect(input()).toHaveAccessibleName("Tệp đính kèm Chọn tệp");
    expect(input()).toHaveAccessibleDescription(
      "PDF, tối đa 20 MB. Tệp quá lớn.",
    );
    expect(input()).toBeInvalid();
  });

  it("is valid and described by nothing with no description and no error", () => {
    render(drawn({ description: "", error: false }));

    expect(input()).toBeValid();
    expect(input()).not.toHaveAttribute("aria-invalid");
    expect(input()).not.toHaveAttribute("aria-describedby");
    expect(document.querySelector("[data-part=error-text]")).toBeNull();
    expect(document.querySelector("[data-part=helper-text]")).toBeNull();
  });

  it("passes on to the input which files it takes", () => {
    render(drawn({ accept: ".pdf,image/*", multiple: true }));

    expect(input()).toHaveAttribute("accept", ".pdf,image/*");
    expect(input().multiple).toBe(true);
  });

  it("belongs whole to the input, the label and the area, so that a press anywhere on them opens it", () => {
    render(drawn());

    expect(input().labels).toHaveLength(2);
    expect(input().labels?.[0]).toBe(part("label"));
    expect(input().labels?.[1]).toBe(part("dropzone"));
  });

  it("hands the app the files chosen, and forgets them, so that the same one can be chosen again", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const onFilesSelect = vi.fn<OnFilesSelect>();
    render(drawn({ onFilesSelect }));
    await user.upload(input(), PDF);

    expect(onFilesSelect).toHaveBeenLastCalledWith([PDF]);
    expect(input().value).toBe("");

    await user.upload(input(), PDF);

    expect(onFilesSelect).toHaveBeenCalledTimes(2);
  });

  it("holds the files chosen to the rules, which the browser lets a user pass by", () => {
    const onFilesReject = vi.fn<OnFilesReject>();
    const onFilesSelect = vi.fn<OnFilesSelect>();
    render(
      drawn({
        accept: "image/*",
        maxSize: 2,
        multiple: true,
        onFilesReject,
        onFilesSelect,
      }),
    );
    fireEvent.change(input(), { target: { files: [PDF, PNG] } });

    expect(onFilesSelect).not.toHaveBeenCalled();
    expect(onFilesReject.mock.lastCall).toStrictEqual([
      [
        { file: PDF, reason: "type" },
        { file: PNG, reason: "size" },
      ],
    ]);
  });

  it("takes the files dropped on the area by the rules, and shows that they are over it", () => {
    const onFilesReject = vi.fn<OnFilesReject>();
    const onFilesSelect = vi.fn<OnFilesSelect>();
    render(drawn({ accept: ".pdf", onFilesReject, onFilesSelect }));
    fireEvent.dragEnter(part("text"), carrying(PDF));

    expect(part("dropzone")).toHaveAttribute("data-dragging", "");

    fireEvent.drop(part("text"), carrying(PNG, PDF));

    expect(part("dropzone")).not.toHaveAttribute("data-dragging");
    expect(onFilesSelect.mock.lastCall).toStrictEqual([[PDF]]);
    expect(onFilesReject.mock.lastCall).toStrictEqual([
      [{ file: PNG, reason: "type" }],
    ]);
  });

  it("drops by the rules and the callbacks of its last draw, one that comes while files are over it too", () => {
    const first = vi.fn<OnFilesSelect>();
    const last = vi.fn<OnFilesSelect>();
    const { rerender } = render(drawn({ onFilesSelect: first }));
    fireEvent.dragEnter(part("text"), carrying(PDF));
    rerender(drawn({ onFilesSelect: last }));

    expect(part("dropzone")).toHaveAttribute("data-dragging");

    rerender(drawn({ multiple: true, onFilesSelect: last }));
    fireEvent.drop(part("text"), carrying(PDF, PNG));

    expect(first).not.toHaveBeenCalled();
    expect(last.mock.lastCall).toStrictEqual([[PDF, PNG]]);
  });

  it("lists the files under the area, named by the label, and draws no list without one", () => {
    const { rerender } = render(
      drawn({ children: <FileUploadItem name="bao-cao.pdf" /> }),
    );

    expect(screen.getByRole("list")).toHaveAccessibleName("Tệp đính kèm");
    expect(screen.getByRole("listitem")).toHaveTextContent("bao-cao.pdf");

    rerender(drawn());

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("is disabled as an input is, and leaves its files as they are", () => {
    render(
      drawn({
        children: (
          <FileUploadItem actions={<Button>Xóa</Button>} name="a.pdf" />
        ),
        disabled: true,
      }),
    );

    expect(input()).toBeDisabled();
    expect(screen.getByRole("button", { name: "Xóa" })).toBeEnabled();
  });

  it("gives its input the focus when the button that had it leaves with its file, though the input was disabled until then", async () => {
    expect.hasAssertions();

    const user = setupUser();
    render(<Removes />);
    screen.getByRole("button", { name: "Xóa mot.pdf" }).focus();
    await user.keyboard("{Enter}");

    await waitFor(() => {
      expect(input()).toHaveFocus();
    });
  });

  it("gives its input the focus when the button that took it from another leaves", async () => {
    expect.hasAssertions();

    const { rerender } = render(listed("mot.pdf", "hai.pdf"));
    screen.getByRole("button", { name: "Xóa mot.pdf" }).focus();
    screen.getByRole("button", { name: "Xóa hai.pdf" }).focus();
    await Promise.resolve();
    rerender(listed("mot.pdf"));

    await waitFor(() => {
      expect(input()).toHaveFocus();
    });
  });

  it("takes no focus when a file leaves whose button did not have it", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const { rerender } = render(listed("mot.pdf", "hai.pdf"));
    screen.getByRole("button", { name: "Xóa hai.pdf" }).focus();
    await user.click(document.body);
    rerender(listed("mot.pdf"));
    // The page is told of what left it in a turn of its own.
    await Promise.resolve();

    expect(document.body).toHaveFocus();
  });

  it("puts ref and id on the input, and the class and the data on the root, under its own", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      drawn({
        className: "max-w-80",
        "data-part": "mine",
        "data-testid": "tep",
        id: "tep",
        ref,
      }),
    );

    expect(ref.current).toBe(input());
    expect(input()).toHaveAttribute("id", "tep");
    expect(screen.getByTestId("tep")).toBe(part("root"));
    expect(part("root")).toHaveClass("max-w-80");
  });

  it("names each part on the page", () => {
    const options = { invalid: true, size: "sm" } as const;
    render(
      drawn({
        children: (
          <>
            <FileUploadItem
              actions={<Button>Xóa</Button>}
              detail="3 MB"
              done
              name="mot.pdf"
            />
            <FileUploadItem error="Mất kết nối" name="hai.pdf" />
          </>
        ),
        description: "PDF",
        dropText: "hoặc thả vào đây",
        error: "Một tệp bị lỗi.",
        size: "sm",
      }),
    );

    expect(unnamedParts(fileUploadRecipe(options))).toStrictEqual([]);
  });
});

/** Draws the item of a file in a list, with what a test gives it. */
function drawItem(given: Partial<FileUploadItemProps> = {}): void {
  render(
    <ul>{createElement(FileUploadItem, { name: "bao-cao.pdf", ...given })}</ul>,
  );
}

describe(FileUploadItem, () => {
  it.each([
    ["bien-ban-hop.pdf", "bien-ban-hop", ".pdf"],
    ["luu.tar.gz", "luu.tar", ".gz"],
    ["du-lieu.sqlite3", "du-lieu", ".sqlite3"],
    ["du-lieu.sqlite33", "du-lieu.sqlite33", ""],
    [".env", ".env", ""],
    ["Biên bản. Hết", "Biên bản. Hết", ""],
    ["LICENSE", "LICENSE", ""],
  ])(
    "gives the name %s whole to a screen reader, and draws it in two parts",
    (name: string, start: string, end: string) => {
      drawItem({ name });

      expect(screen.getByText(name, { ignore: "[aria-hidden]" })).toHaveClass(
        "sr-only",
      );
      expect(part("item-name-start")).toHaveTextContent(start);
      expect(part("item-name-start")).toHaveAttribute("aria-hidden", "true");
      expect(part("item-name-end").textContent).toBe(end);
      expect(part("item-name-end")).toHaveAttribute("aria-hidden", "true");
    },
  );

  it("draws how far the upload is as a bar named by the file, before the words of the app", () => {
    drawItem({ detail: "62%", progress: 62 });

    expect(screen.getByRole("progressbar")).toHaveAccessibleName("bao-cao.pdf");
    expect(screen.getByRole("progressbar")).toHaveValue(62);
    expect(part("item-text")).toHaveTextContent("62%");
  });

  it("draws the bar of an upload that has not started", () => {
    drawItem({ progress: 0 });

    expect(screen.getByRole("progressbar")).toHaveValue(0);
  });

  it("draws no line under the name of a file that has nothing to say", () => {
    drawItem({ detail: "" });

    expect(document.querySelector("[data-part=item-text]")).toBeNull();
  });

  it("draws a check once it is done, which no screen reader meets, and no bar", () => {
    drawItem({ detail: "3 MB", done: true });

    expect(part("item-indicator")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
  });

  it("says why it failed in place of the bar and of the words", () => {
    drawItem({ detail: "62%", error: "Mất kết nối", progress: 62 });

    expect(part("item-content")).toHaveTextContent("Mất kết nối");
    expect(screen.queryByText("62%")).not.toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(part("item-preview")).toHaveClass("text-destructive");
  });

  it("draws the app's picture in place of the icon", () => {
    drawItem({ picture: <img alt="" src="data:," /> });

    expect(part("item-preview").children).toHaveLength(1);
    expect(part("item-preview").firstElementChild).toBeInstanceOf(
      HTMLImageElement,
    );
  });

  it("puts ref, id, the class and the data on the item, under its own", () => {
    const ref = createRef<HTMLLIElement>();
    drawItem({
      className: "mt-2",
      "data-part": "mine",
      "data-testid": "tep",
      id: "tep",
      ref,
    });
    const item = screen.getByRole("listitem");

    expect(ref.current).toBe(item);
    expect(item).toBe(screen.getByTestId("tep"));
    expect(item).toHaveAttribute("id", "tep");
    expect(item).toHaveAttribute("data-part", "item");
    expect(item).toHaveClass("mt-2");
  });
});

describe(FileUploadButton, () => {
  it("is a button that opens the window of files by an input that nobody meets", async () => {
    expect.hasAssertions();

    const user = setupUser();
    const click = vi.spyOn(HTMLInputElement.prototype, "click");
    render(
      <FileUploadButton
        onFilesReject={vi.fn<OnFilesReject>()}
        onFilesSelect={vi.fn<OnFilesSelect>()}
      >
        Đính kèm
      </FileUploadButton>,
    );
    await user.click(screen.getByRole("button", { name: "Đính kèm" }));

    expect(click.mock.contexts).toStrictEqual([hidden()]);
    expect(hidden()).not.toBeVisible();
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("holds the files to its rules, as an area does", () => {
    const onFilesReject = vi.fn<OnFilesReject>();
    const onFilesSelect = vi.fn<OnFilesSelect>();
    render(
      <FileUploadButton
        accept=".pdf"
        multiple
        onFilesReject={onFilesReject}
        onFilesSelect={onFilesSelect}
      >
        Đính kèm
      </FileUploadButton>,
    );

    expect(hidden()).toHaveAttribute("accept", ".pdf");
    expect(hidden().multiple).toBe(true);

    fireEvent.change(hidden(), { target: { files: [PNG, PDF] } });

    expect(onFilesSelect.mock.lastCall).toStrictEqual([[PDF]]);
    expect(onFilesReject.mock.lastCall).toStrictEqual([
      [{ file: PNG, reason: "type" }],
    ]);
  });

  it("looks as a Button of its variant and size, and takes ref, id, the class and the data", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <Button className="ms-2" size="xs" variant="outline">
          Mẫu
        </Button>
        <FileUploadButton
          className="ms-2"
          data-testid="nut"
          disabled
          id="nut"
          onFilesReject={vi.fn<OnFilesReject>()}
          onFilesSelect={vi.fn<OnFilesSelect>()}
          ref={ref}
          size="xs"
          variant="outline"
        >
          Đính kèm
        </FileUploadButton>
      </>,
    );
    const button = screen.getByRole("button", { name: "Đính kèm" });

    expect(ref.current).toBe(button);
    expect(button).toBe(screen.getByTestId("nut"));
    expect(button).toHaveAttribute("id", "nut");
    expect(button).toBeDisabled();
    expect(button.className).toBe(
      screen.getByRole("button", { name: "Mẫu" }).className,
    );
  });
});
