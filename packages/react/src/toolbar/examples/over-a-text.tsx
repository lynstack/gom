"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px. The `label` of its tool is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";
const QUOTE = "M3 4v8M6.5 5h7M6.5 8h7M6.5 11h4.5";
const BULLETS = "M6 4h7.5M6 8h7.5M6 12h7.5M2.75 4h.01M2.75 8h.01M2.75 12h.01";

/** The bar above the text area: 8 px of padding and a bottom border, which the toolbar does not have itself. */
function bar(tools: ReactNode): ReactNode {
  return <div className="border-b border-border p-2">{tools}</div>;
}

/** The formats that are on, by name. */
type Formats = Readonly<Record<string, boolean>>;

/** A toolbar above a text area, in a card that frames both: the card supplies the background and the outer border, and the toolbar is only the row. */
function ToolbarOverAText(): ReactNode {
  const [formats, setFormats] = useState<Formats>({ Bold: true });

  function tool(label: string, path: string): ReactNode {
    return (
      <ToggleButton
        icon={icon(path)}
        label={label}
        labelHidden
        onPressedChange={(pressed: boolean) => {
          setFormats({ ...formats, [label]: pressed });
        }}
        pressed={formats[label] === true}
        size="sm"
      />
    );
  }

  const tools = (
    <Toolbar label="Formatting">
      {tool("Bold", BOLD)}
      {tool("Italic", ITALIC)}
      <ToolbarSeparator />
      {tool("Quote", QUOTE)}
      {tool("Bulleted list", BULLETS)}
    </Toolbar>
  );

  return (
    <Card className="w-full max-w-md" padding="none" variant="field">
      {bar(tools)}
      <textarea
        aria-label="Note"
        className="block min-h-24 w-full resize-none px-4 py-3 text-sm/6 outline-none"
        defaultValue="The first take is the one to keep."
      />
    </Card>
  );
}

export { ToolbarOverAText };
