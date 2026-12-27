"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { boldIcon, italicIcon, underlineIcon } from "@/home/home-icons.tsx";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { Panel } from "@/home/showcase/panel.tsx";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { copyIcon } from "@/chrome/icons.tsx";
import { useCopy } from "@/code/use-copy.ts";
import { useState } from "react";

/** The sentence that the tools format: Vietnamese, with stacked tone marks. */
const SENTENCE = "Ấm trà gốm này được nặn bằng tay, tráng men rồi nung.";

/** Which formats the sentence has, each on or off. */
interface Formats {
  readonly bold: boolean;
  readonly italic: boolean;
  readonly underlined: boolean;
}

/** The three formats, each a toggle button that stays pressed while its format is on. */
function toggles(
  formats: Formats,
  change: (changed: Partial<Formats>) => void,
): ReactNode {
  return (
    <>
      <ToggleButton
        icon={boldIcon()}
        label="Bold"
        labelHidden
        onPressedChange={(bold: boolean) => {
          change({ bold });
        }}
        pressed={formats.bold}
        size="sm"
      />
      <ToggleButton
        icon={italicIcon()}
        label="Italic"
        labelHidden
        onPressedChange={(italic: boolean) => {
          change({ italic });
        }}
        pressed={formats.italic}
        size="sm"
      />
      <ToggleButton
        icon={underlineIcon()}
        label="Underline"
        labelHidden
        onPressedChange={(underlined: boolean) => {
          change({ underlined });
        }}
        pressed={formats.underlined}
        size="sm"
      />
    </>
  );
}

/**
 * A toolbar over the text it formats: three toggle buttons that stay
 * pressed and a button that copies, in one stop of Tab, where the arrow
 * keys move. Each tool is an icon with its name in a tooltip.
 */
function EditorPanel(props: { readonly className: string }): ReactNode {
  const [formats, setFormats] = useState<Formats>({
    bold: true,
    italic: false,
    underlined: false,
  });
  const { copy } = useCopy("Copied the sentence");
  return (
    <Panel className={props.className} title="Note">
      <Toolbar label="Formatting">
        {toggles(formats, (changed: Partial<Formats>) => {
          setFormats({ ...formats, ...changed });
        })}
        <ToolbarSeparator />
        <IconButton
          label="Copy"
          onClick={() => {
            copy(SENTENCE);
          }}
          size="sm"
        >
          {copyIcon()}
        </IconButton>
      </Toolbar>
      <p
        className="text-lg/8 data-bold:font-semibold data-italic:italic data-underlined:underline data-underlined:underline-offset-4"
        data-bold={formats.bold ? "" : undefined}
        data-italic={formats.italic ? "" : undefined}
        data-underlined={formats.underlined ? "" : undefined}
        lang="vi"
      >
        {SENTENCE}
      </p>
    </Panel>
  );
}

export { EditorPanel };
