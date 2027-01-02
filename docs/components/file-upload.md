# FileUpload

A file upload is an area where the user picks files or drops them, with
the files listed under it. It hands the files to your app, which uploads
them.

<Import of="file-upload">

```tsx
import {
  FileUpload,
  FileUploadButton,
  FileUploadItem,
} from "@lynstack/gom-react/file-upload";
```

</Import>

<Views>

<Guide>

<Example name="file-upload/attachments">

```tsx
"use client";

import { FileUpload, FileUploadItem } from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { XIcon } from "@lynstack/gom-react/icons/x";
import { useState } from "react";

/** The largest size of a file: 20 MB. */
const LARGEST = 20_000_000;

/** What the user reads for each reason. */
const REASONS: Readonly<Record<RejectedFile["reason"], string>> = {
  count: "Add one file at a time",
  folder: "Folders can't be added",
  size: "Larger than 20 MB",
  type: "Not a PDF or an image",
};

const SIZE = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
  style: "unit",
  unit: "byte",
  unitDisplay: "narrow",
});

/** A file that the app holds, with an id that tells it from another of its name. */
interface Attachment {
  readonly file: Readonly<File>;
  readonly id: string;
}

/** `files` as the app holds them. */
function attachmentsOf(
  files: readonly Readonly<File>[],
): readonly Attachment[] {
  return files.map((file: Readonly<File>) => ({
    file,
    id: crypto.randomUUID(),
  }));
}

/** What the user reads of the files that were not taken: the name of each, and why. */
function explain(rejected: readonly RejectedFile[]): string {
  return rejected
    .map(({ file, reason }: RejectedFile) => `${file.name}: ${REASONS[reason]}`)
    .join(". ");
}

/** The button that removes the file `name`. */
function removeButton(name: string, onClick: () => void): ReactNode {
  return (
    <IconButton label={`Remove ${name}`} onClick={onClick} size="sm">
      <XIcon />
    </IconButton>
  );
}

/** Files that the app keeps in state. A real app starts an upload in `onFilesSelect`. */
function FileUploadAttachments(): ReactNode {
  const [files, setFiles] = useState<readonly Attachment[]>([]);
  const [error, setError] = useState<string>();

  return (
    <FileUpload
      accept=".pdf,image/*"
      action={files.length > 0 ? "Add files" : "Choose files"}
      className="w-full max-w-md"
      description="PDF or images, up to 20 MB each"
      dropText="or drop them here"
      error={error}
      label="Attachments"
      maxSize={LARGEST}
      multiple
      onFilesReject={(rejected: readonly RejectedFile[]) => {
        setError(explain(rejected));
      }}
      onFilesSelect={(added: readonly Readonly<File>[]) => {
        setError(undefined);
        setFiles([...files, ...attachmentsOf(added)]);
      }}
      size={files.length > 0 ? "sm" : "md"}
    >
      {files.map(({ file, id }: Attachment) => (
        <FileUploadItem
          actions={removeButton(file.name, () => {
            setFiles(files.filter((one: Attachment) => one.id !== id));
          })}
          detail={SIZE.format(file.size)}
          key={id}
          name={file.name}
        />
      ))}
    </FileUpload>
  );
}

export { FileUploadAttachments };
```

</Example>

## Anatomy

You write two components: `FileUpload` for the area, and a
`FileUploadItem` for each file. They render the rest.

<Anatomy of="file-upload" example="file-upload/files">

| Part            | From               | Element             | Description                                                                                   |
| --------------- | ------------------ | ------------------- | --------------------------------------------------------------------------------------------- |
| `root`          | `<FileUpload>`     | `div`               | The column. It is as wide as its container.                                                   |
| `label`         | `label`            | `label`             | What the files are. A click on it opens the browser's file picker.                            |
| `dropzone`      |                    | `label`             | The area: a click anywhere on it opens the file picker, and files are dropped on it.          |
| `hiddenInput`   |                    | `input type="file"` | The native input, visually hidden. It receives focus and keyboard input.                      |
| `edge`          |                    | `svg`               | The dashed edge, solid while files are dragged over the area.                                 |
| `icon`          |                    | `span`              | The tile that holds the arrow.                                                                |
| `arrow`         |                    | `svg`               | The icon, which rises while files are dragged over the area.                                  |
| `text`          |                    | `span`              | The column of the words.                                                                      |
| `trigger`       | `action`           | `span`              | The text to press. It is part of the input's accessible name.                                 |
| `dropText`      | `dropText`         | `span`              | The text that says files can be dropped. Not shown on a touch screen.                         |
| `helperText`    | `description`      | `span`              | The limits. The input is described by it.                                                     |
| `errorText`     | `error`            | `span`              | The error message, under the area. With one, the input is invalid.                            |
| `itemGroup`     | `children`         | `ul`                | The list of the files, named by `label`.                                                      |
| `item`          | `<FileUploadItem>` | `li`                | One file, in a row 64 px tall in each of its states.                                          |
| `itemPreview`   | `picture`          | `span`              | An icon, which is an alert once the file failed, or your thumbnail.                           |
| `itemContent`   |                    | `span`              | The column of the name and the line under it.                                                 |
| `itemName`      | `name`             | `span`              | The name, on one line. It holds the whole of it for screen readers and for copying.           |
| `itemNameStart` |                    | `span`              | The visible name without its extension, cut with an ellipsis where it does not fit.           |
| `itemNameEnd`   |                    | `span`              | The visible extension, which is never cut.                                                    |
| `itemText`      |                    | `span`              | The line under the name: the progress bar of `progress`, the check of `done`, and the detail. |
| `itemIndicator` | `done`             | `svg`               | The check of a file that is uploaded.                                                         |
| `itemDetail`    | `detail`           | `span`              | The size, or how far the upload is.                                                           |
| `itemErrorText` | `error`            | `span`              | Why the file failed, in place of the line.                                                    |
| `itemActions`   | `actions`          | `span`              | Your buttons.                                                                                 |

```tsx
<FileUpload
  label="…"
  action="…"
  dropText="…"
  description="…"
  error="…"
  onFilesSelect={…}
  onFilesReject={…}
>
  <FileUploadItem name="…" progress={…} detail="…" actions={…} />
  <FileUploadItem name="…" done detail="…" actions={…} />
  <FileUploadItem name="…" error="…" actions={…} />
</FileUpload>
```

</Anatomy>

## Usage

```tsx
"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { useState } from "react";

function ReportUpload({
  upload,
}: {
  upload: (files: readonly File[]) => void;
}) {
  const [error, setError] = useState<string>();
  return (
    <FileUpload
      accept=".pdf"
      action="Choose a file"
      dropText="or drop it here"
      error={error}
      label="Report"
      onFilesReject={([first]: readonly RejectedFile[]) => {
        setError(`${first?.file.name} is not a PDF.`);
      }}
      onFilesSelect={(files) => {
        setError(undefined);
        upload(files);
      }}
    />
  );
}
```

- `onFilesSelect` receives the files that `accept`, `maxSize` and
  `multiple` allow, whether the user picked them or dropped them. Start
  the upload there.
- `onFilesReject` receives the others, each with a `reason`: `"type"`,
  `"size"`, `"count"` or `"folder"`. Tell the user which file it was, and
  why, in `error`. When one pick has both kinds, `onFilesSelect` is
  called first: clear the error there, and set it in `onFilesReject`.
- These checks help the user. They protect nothing: check each file
  again on your server.
- The component keeps no file. Render a `FileUploadItem` for each one
  your app has.
- Set `size` to `sm` once there are files, so that the area makes room
  for them. It does not shrink by itself.
- To limit how many files there are in all, set `disabled` when your app
  has enough, and say so in `description`. The files can still be
  removed.
- `accept` matches a file by its extension or by the MIME type that the
  operating system gives it. Some systems have none for a rare type, so
  name the extension too: `"image/*,.heic"`.
- `FileUpload` takes `ref` and `id`, which go to the input, and `data-*`,
  which go to the root element. It accepts no other native attribute.

### When to use

- For files that the user adds to a form, a message or a record.
- For a single button with no area, use
  [`FileUploadButton`](#a-button-alone).

### When not to use

- For a picture with a shape of its own, such as an
  [Avatar](avatar.md), build a control of your own on a
  `FileUploadButton`.
- For the progress of something that is not a file, use a
  [ProgressBar](progress-bar.md).

### Do and don't

<Rules>

<Do example="file-upload/one-file">

**Do** say what is allowed before the user picks, and name the file and
the reason when one is rejected.

</Do>

<Dont example="file-upload/vague-error">

**Don't** leave the user to guess. This error names no file and no
reason, and nothing said beforehand what is allowed.

</Dont>

</Rules>

## Examples

### A file in each state

While a file uploads, pass `progress`, and the percentage as `detail`.
Once it is uploaded, replace `progress` with `done`. When it fails, pass
`error`, and an action to retry. Name the file in the label of each
button.

<Example name="file-upload/files">

```tsx
"use client";

import { FileUpload, FileUploadItem } from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { RefreshIcon } from "@lynstack/gom-react/icons/refresh";
import { XIcon } from "@lynstack/gom-react/icons/x";

/** What this example does with a file, or with a press: nothing. */
function ignore(): void {
  // A real app uploads the files, cancels, tries again.
}

/** A button of a file, named for what it does and for the file. */
function action(label: string, icon: ReactNode): ReactNode {
  return (
    <IconButton label={label} onClick={ignore} size="sm">
      {icon}
    </IconButton>
  );
}

/** What the user can do with a file that failed. */
const AFTER_A_FAILURE: ReactNode = (
  <>
    {action("Retry interview.m4a", <RefreshIcon />)}
    {action("Remove interview.m4a", <XIcon />)}
  </>
);

/** A file while it is uploaded, one that is, and one that failed. */
function FileUploadFiles(): ReactNode {
  return (
    <FileUpload
      action="Add files"
      className="w-full max-w-md"
      description="Up to 20 MB each"
      dropText="or drop them here"
      error="1 file was not uploaded."
      label="Attachments"
      multiple
      onFilesReject={ignore}
      onFilesSelect={ignore}
      size="sm"
    >
      <FileUploadItem
        actions={action("Cancel report.pdf", <XIcon />)}
        detail="62%"
        name="report.pdf"
        progress={62}
      />
      <FileUploadItem
        actions={action("Remove minutes.docx", <XIcon />)}
        detail="Uploaded, 840 KB"
        done
        name="minutes.docx"
      />
      <FileUploadItem
        actions={AFTER_A_FAILURE}
        error="Connection lost"
        name="interview.m4a"
      />
    </FileUpload>
  );
}

export { FileUploadFiles };
```

</Example>

### One file

Without `multiple`, the user picks one file. When several are dropped,
the first one allowed is selected, and the others are rejected with the
reason `"count"`.

<Example name="file-upload/one-file">

```tsx
"use client";

import { FileUpload } from "@lynstack/gom-react/file-upload";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { useState } from "react";

/** One file, which takes the place of the one before: without `multiple`, a second one dropped with it is rejected. */
function FileUploadOneFile(): ReactNode {
  const [contract, setContract] = useState<string>();
  const [error, setError] = useState<string>();
  return (
    <FileUpload
      accept=".pdf"
      action={contract === undefined ? "Choose a file" : "Choose another file"}
      className="w-full max-w-md"
      description={contract ?? "One PDF"}
      dropText="or drop it here"
      error={error}
      label="Contract"
      onFilesReject={([first]: readonly RejectedFile[]) => {
        setError(
          first?.reason === "count"
            ? "Only one file can be added. The first PDF was taken."
            : `${first?.file.name} is not a PDF.`,
        );
      }}
      onFilesSelect={([file]: readonly Readonly<File>[]) => {
        setError(undefined);
        setContract(file?.name);
      }}
      size="sm"
    />
  );
}

export { FileUploadOneFile };
```

</Example>

### A button alone

`FileUploadButton` looks like a [Button](button.md) and takes its
`variant` and `size`. It applies the same rules, and calls the same two
callbacks.

<Example name="file-upload/button">

```tsx
"use client";

import { FileUploadButton } from "@lynstack/gom-react/file-upload";
import { PaperclipIcon } from "@lynstack/gom-react/icons/paperclip";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-upload";
import { useState } from "react";

/** The largest size of a file: 5 MB. */
const LARGEST = 5_000_000;

/** A button in a row of tools, with what was attached beside it. */
function FileUploadFromButton(): ReactNode {
  const [status, setStatus] = useState("Up to 5 MB each");
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <FileUploadButton
        maxSize={LARGEST}
        multiple
        onFilesReject={(files: readonly RejectedFile[]) => {
          setStatus(`Larger than 5 MB: ${files[0]?.file.name}`);
        }}
        onFilesSelect={(files: readonly Readonly<File>[]) => {
          setStatus(`Attached: ${files.length}`);
        }}
        size="sm"
      >
        <PaperclipIcon className="shrink-0" />
        Attach
      </FileUploadButton>
      <output className="min-w-0 wrap-anywhere text-muted-foreground">
        {status}
      </output>
    </div>
  );
}

export { FileUploadFromButton };
```

</Example>

### Drop anywhere

`takeDroppedFiles` makes any element take dropped files: a note, a
conversation, or the whole page with `document.body`. Call it in an
effect, and return what it returns, which stops it. `onDraggingChange`
says when to show that files can be dropped. Dropping cannot be done with
a keyboard, so give the user a `FileUploadButton` too.

A FileUpload inside the element takes the files dropped on it, and the
element takes the rest. It also leaves files to anything inside it that
calls `preventDefault()` on their drag, as a code editor does. To take the
files dropped on the editor too, pass `takePrevented`, and keep the editor
from reading them itself: CodeMirror, for one, inserts the text of a
dropped file unless your own `drop` handler stops it.

<Example name="file-upload/drop-anywhere">

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { RejectedFile } from "@lynstack/gom-react/file-drop";
import { takeDroppedFiles } from "@lynstack/gom-react/file-drop";

/** A note that takes files dropped anywhere on it. For the whole page, take `document.body` as the element. */
function FileUploadDropAnywhere(): ReactNode {
  const note = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("Drop images anywhere on this note.");

  useEffect(
    () =>
      note.current === null
        ? undefined
        : takeDroppedFiles(note.current, {
            accept: "image/*",
            multiple: true,
            onDraggingChange: setDragging,
            onFilesReject: (files: readonly RejectedFile[]) => {
              setStatus(`Not an image: ${files[0]?.file.name}`);
            },
            onFilesSelect: (files: readonly Readonly<File>[]) => {
              setStatus(`Images added: ${files.length}`);
            },
          }),
    [],
  );

  return (
    <div
      className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-sm text-card-foreground"
      ref={note}
    >
      <output className="wrap-anywhere">
        {dragging ? "Let go to add the images." : status}
      </output>
    </div>
  );
}

export { FileUploadDropAnywhere };
```

</Example>

## Props

### Props of FileUpload

<Props of="FileUploadProps">

| Prop            | Type                                         | Default  | Description                                                                                                                                                                                                                                                                       |
| --------------- | -------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                                  | Required | The label, above the area. With `action` it is the accessible name of the file input: "Attachments Choose files".                                                                                                                                                                 |
| `labelHidden`   | `boolean`                                    | `false`  | Hides the label visually, where a heading beside it already names the files. Screen readers still read it.                                                                                                                                                                        |
| `action`        | `ReactNode`                                  | Required | The text to press, in the area: "Choose files".                                                                                                                                                                                                                                   |
| `dropText`      | `ReactNode`                                  | —        | The text after `action`: "or drop them here". It is not shown on a touch screen, where nothing is dragged.                                                                                                                                                                        |
| `description`   | `ReactNode`                                  | —        | The limits, under `action`: which files, and how large. A screen reader reads it through `aria-describedby`. Nothing renders for `undefined`, `null`, `false` and `""`.                                                                                                           |
| `error`         | `ReactNode`                                  | —        | The error message, under the area, whose edge turns to `destructive`. It sets `aria-invalid`, and a screen reader reads it through `aria-describedby`. Nothing renders for `undefined`, `null`, `false` and `""`.                                                                 |
| `size`          | `"sm" \| "md"`                               | `"md"`   | The size of the area: `md` is a column, and `sm` one row, 64 px tall, for a dialog, or once there are files under it.                                                                                                                                                             |
| `disabled`      | `boolean`                                    | `false`  | The native `disabled` attribute: the user cannot pick a file, or drop one. The files stay as they are, so that one can still be removed.                                                                                                                                          |
| `children`      | `ReactNode`                                  | —        | The files, each a `FileUploadItem`, in a list under the area. The list takes its accessible name from `label`.                                                                                                                                                                    |
| `className`     | `string`                                     | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                      |
| `id`            | `string`                                     | —        | The id of the file input. The ids of the words around it derive from it, such as `-label` and `-error`. Without it, React generates one (`useId`).                                                                                                                                |
| `ref`           | `Ref<HTMLInputElement>`                      | —        | A ref to the `<input type="file">`, which is the element that receives focus: use it to move focus to the area.                                                                                                                                                                   |
| `onFilesSelect` | `(files: readonly Readonly<File>[]) => void` | Required | Called with the files that the user picked and the rules allow. The list is never empty. The component keeps none of them: upload them, or put them in state, here. When some of the files were rejected, `onFilesReject` is called right after.                                  |
| `onFilesReject` | `(files: readonly RejectedFile[]) => void`   | Required | Called with the files that the rules do not allow, each as `{ file, reason }`. The list is never empty. `reason` is `"type"`, `"size"`, `"count"` (more than one file dropped without `multiple`: the first one allowed is selected) or `"folder"`. Tell the user why.            |
| `accept`        | `string`                                     | —        | The file types allowed, as in the native attribute: extensions and MIME types, separated by commas, `".pdf,image/*"`. It is also checked after the user picks. Name an extension for a type that an operating system may not know, such as `.heic`: its MIME type is empty there. |
| `maxSize`       | `number`                                     | —        | The largest size of each file, in bytes.                                                                                                                                                                                                                                          |
| `multiple`      | `boolean`                                    | `false`  | Whether the user can pick more than one file at a time.                                                                                                                                                                                                                           |
| `data-*`        | `boolean \| number \| string`                | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                         |

</Props>

### Props of FileUploadItem

<Props of="FileUploadItemProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | `string`                      | Required | The name of the file, on one line. One that is too long is cut before its extension: "minutes-of….pdf".                                                                                                   |
| `detail`    | `ReactNode`                   | —        | What stands under the name: the size, "1.2 MB", or with `progress` how far the upload is, "62%", at the end of the bar.                                                                                   |
| `progress`  | `number`                      | —        | How far the upload is, in percent, 0 to 100: a ProgressBar under the name. When omitted, there is no bar.                                                                                                 |
| `done`      | `boolean`                     | `false`  | Whether the file is uploaded: a check before `detail`. A screen reader does not read the check: say it in `detail` too, "Uploaded", or announce it.                                                       |
| `error`     | `ReactNode`                   | —        | Why the file failed: "Connection lost". It takes the place of the bar and of `detail`. Nothing renders for `undefined`, `null`, `false` and `""`.                                                         |
| `picture`   | `ReactNode`                   | —        | A thumbnail in place of the icon, cropped to a square of 40 px: an `<img>` with `className="size-full object-cover"` and an empty `alt`.                                                                  |
| `actions`   | `ReactNode`                   | —        | What the user can do with the file: IconButtons of the size `sm`, to cancel, to retry, to remove. Name the file in each label: "Remove report.pdf".                                                       |
| `className` | `string`                      | —        | Classes for layout only, on the `<li>`: margin.                                                                                                                                                           |
| `id`        | `string`                      | —        | The `id` of the `<li>`. When omitted, it has none.                                                                                                                                                        |
| `ref`       | `Ref<HTMLLIElement>`          | —        | A ref to the `<li>`.                                                                                                                                                                                      |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of FileUploadButton

<Props of="FileUploadButtonProps">

| Prop            | Type                                                                                                                                                                | Default       | Description                                                                                                                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `ReactNode`                                                                                                                                                         | Required      | The label. It may include an icon before or after the text.                                                                                                                                                                                                                       |
| `variant`       | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "destructive-ghost" \| "destructive-outline" \| "link" \| "active" \| "success" \| "warning"` | `"secondary"` | What the action is for, as in a Button.                                                                                                                                                                                                                                           |
| `size`          | `"xs" \| "sm" \| "compact" \| "md" \| "lg"`                                                                                                                         | `"md"`        | The minimum height, as in a Button.                                                                                                                                                                                                                                               |
| `disabled`      | `boolean`                                                                                                                                                           | `false`       | The native `disabled` attribute. The button cannot be clicked or focused.                                                                                                                                                                                                         |
| `className`     | `string`                                                                                                                                                            | —             | Classes for layout only: margin, width, grid placement.                                                                                                                                                                                                                           |
| `id`            | `string`                                                                                                                                                            | —             | The `id` of the button. When omitted, it has none.                                                                                                                                                                                                                                |
| `ref`           | `Ref<HTMLButtonElement>`                                                                                                                                            | —             | A ref to the `<button>`.                                                                                                                                                                                                                                                          |
| `onFilesSelect` | `(files: readonly Readonly<File>[]) => void`                                                                                                                        | Required      | Called with the files that the user picked and the rules allow. The list is never empty. The component keeps none of them: upload them, or put them in state, here. When some of the files were rejected, `onFilesReject` is called right after.                                  |
| `onFilesReject` | `(files: readonly RejectedFile[]) => void`                                                                                                                          | Required      | Called with the files that the rules do not allow, each as `{ file, reason }`. The list is never empty. `reason` is `"type"`, `"size"`, `"count"` (more than one file dropped without `multiple`: the first one allowed is selected) or `"folder"`. Tell the user why.            |
| `accept`        | `string`                                                                                                                                                            | —             | The file types allowed, as in the native attribute: extensions and MIME types, separated by commas, `".pdf,image/*"`. It is also checked after the user picks. Name an extension for a type that an operating system may not know, such as `.heic`: its MIME type is empty there. |
| `maxSize`       | `number`                                                                                                                                                            | —             | The largest size of each file, in bytes.                                                                                                                                                                                                                                          |
| `multiple`      | `boolean`                                                                                                                                                           | `false`       | Whether the user can pick more than one file at a time.                                                                                                                                                                                                                           |
| `data-*`        | `boolean \| number \| string`                                                                                                                                       | —             | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                         |

</Props>

`fileUploadRecipe`, exported beside the components, takes `size`,
`labelHidden`, `disabled`, `invalid`, `failed` and `classNames`. If you
need your own markup, put the classes of each part on your own elements,
and set `data-dragging` on the `dropzone` while files are dragged over
it.

## Keyboard interactions

| Key                                | Action                                                                |
| ---------------------------------- | --------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the area, then to the buttons of each file             |
| <kbd>Space</kbd>, <kbd>Enter</kbd> | On the area, opens the browser's file picker. On a button, presses it |

## Accessibility

Accessibility (a11y) of the file upload:

- **Role and name.** It is a native `<input type="file">`, named by
  `label` and `action` together: "Attachments Choose files". Browsers
  give it no role that they agree on: a test finds it by its label.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows
  around the area on keyboard focus (`:focus-visible`). When the button
  that has focus leaves the page with its file, focus moves to the input,
  unless the input is disabled.
- **No drag needed.** Everything a drop does, the file picker does too.
- **The files** are a list, named by `label`. A screen reader reads the
  whole name of a file, also where it is cut on screen.
- **Nothing is announced.** Your app
  [announces](../foundations/states.md#announcing-a-change) that a file
  was uploaded, was rejected or failed. The check of `done` is not read
  by a screen reader: write "Uploaded" in `detail`.
- **Target size.** The area is at least 64 px tall.
- **Reduced motion.** With `prefers-reduced-motion` the arrow does not
  rise.
- **Forced colors.** The edge, the icons and the words keep a color of
  the system, and the edge turns solid while files are dragged over the
  area.

Automated tests cover the name, the keys, the file picker, the drop, the
rules, the focus after a file is removed, forced colors and axe on every
state. Not tested with a screen reader, on a real phone, or with a drag
in Safari itself.

### Limitations

- **It uploads nothing**, and has no `name` and no `required`: a form
  does not submit its files. Add them to your `FormData`
  ([Forms](../guides/forms.md)).
- A folder is rejected, not opened.
- There is no paste, no camera capture and no smallest size.
- It makes no thumbnail: pass one as `picture`.
- While a FileUpload is on the page, a file dropped beside it does
  nothing. Without one, a browser opens the file in place of the page.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Parts](../architecture.md#props-or-parts): a file upload holds a list
of the app's own. The area takes its words as props, since it is one
control. The recipe is `@lynstack/gom-core/file-upload`, and the
components are in `@lynstack/gom-react/file-upload`.

The control is the browser's own, in a `<label>` that is the whole area,
so it opens the file picker before the page has its JavaScript
([TypeScript and React](../conventions.md#typescript-and-react)). Ark
UI's FileUpload keeps the files itself, hides its input from screen
readers, and nests a button in an element with the role `button`.

The drop is plain TypeScript of the core,
`@lynstack/gom-core/file-drop`, which knows no component. It decides
which files are allowed for the file picker too: a browser applies
`accept` to neither a drop nor a user who turns the filter off.

The input is emptied after each pick, so that the same file can be
picked again.

### Parts

| Part                      | Description                                                   |
| ------------------------- | ------------------------------------------------------------- |
| Label                     | Above the area                                                |
| Area                      | `md`: a column, centered. `sm`: one row                       |
| Edge                      | An `<svg>`, since each browser dashes a border in its own way |
| Tile, arrow               | An icon of 20 px in a tile                                    |
| Action, drop text, limits | The first two on one line, the limits under them              |
| Error                     | Under the area                                                |
| Files                     | Rows of one card, with a line between two                     |
| Row                       | A preview, the name over one line, and the buttons            |

### Size

| What                           | `md`                            | `sm`                |
| ------------------------------ | ------------------------------- | ------------------- |
| Padding of the area            | 28 px above, 24 px at its sides | 12 px               |
| Tile                           | 44 px, corner 14 px             | 40 px, corner 12 px |
| Between the tile and the words | 12 px                           | 12 px               |

The area and the card of the files have a corner of 16 px. The edge is
1 px, in dashes of 5 px, 5 px apart. The words are 14 px on a 20 px line,
the action at weight 500, and the limits 12 px on an 18 px line.

A row is 64 px tall on a fine pointer: 12 px of padding around a preview
of 40 px with a corner of 12 px, or around the name at 14/20, 2 px, and a
line at 12/18. The files are 12 px under what stands above them.

A name keeps its extension when that is 8 characters at most, with its
dot.

### Colors

| Part              | Color                                                                               |
| ----------------- | ----------------------------------------------------------------------------------- |
| Area              | `card`, `primary` at 10% while files are dragged over it                            |
| Edge              | `input`, `primary` when hovered or dragged over, `destructive` with an error        |
| Tile              | `primary` on `primary` at 10%, `primary-foreground` on `primary` while dragged over |
| Action            | `primary`                                                                           |
| Limits, detail    | `muted-foreground`                                                                  |
| Card of the files | `card`, with its edge and its lines in `border`                                     |
| Preview           | `muted-foreground` on `muted`, `destructive` on `destructive` at 10% once failed    |
| Check             | `success-foreground`                                                                |

### States

Of the [states](../foundations/states.md), those that apply:

| State        | What the user sees                                                               | Behavior                                                 |
| ------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Hovered      | The edge in `primary`, over 150 ms, and the action underlined                    | Anywhere on the area                                     |
| Focused      | The [focus ring](../foundations/states.md#focus) around the area                 | On keyboard focus only (`:focus-visible`)                |
| Dragged over | The edge solid, the tint, the tile filled, and the arrow up by 2 px, over 150 ms | While files are over the area. Not for text or a link    |
| Disabled     | The label and the area dimmed to half. The files are not                         | The native `disabled`. A file dropped there does nothing |
| Invalid      | The edge in `destructive`, and the error under the area                          | `aria-invalid`                                           |
| Loading      | A progress bar in the row of a file                                              | The app passes `progress`                                |
| Failed       | An alert in place of the icon of the file, and the reason in place of the line   | The app passes `error` to the item                       |
| Empty        | The area alone, with no list                                                     |                                                          |

Busy does not apply: files can be added while others upload.

### Text

Every word is a prop, the reasons for a rejected file among them. The
component ships no built-in text, and formats no size.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `file-upload/attachments`,
  `file-upload/files`, `file-upload/one-file`, `file-upload/button`,
  `file-upload/drop-anywhere`, and `file-upload/vague-error`, what not to
  do;
- `file-upload/sizes`, `file-upload/invalid`, `file-upload/off`, disabled
  with a file, and `file-upload/label-hidden`;
- `file-upload/rows`, with a file in each state;
- `file-upload/stacked-accents`, with Ấ, Ễ, ỗ and ự in the words and in a
  name;
- `file-upload/long-words`, in a narrow column, where a name is cut and a
  word with no space breaks;
- `file-upload/held` and `file-upload/held-one`, which the contract test
  picks files in, drops them on and removes them from;
- `file-upload/buttons`, two `FileUploadButton`s.

</Spec>

</Views>
