import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { ToolbarFormatting } from "./examples/formatting.tsx";
import { ToolbarOfTwo } from "./examples/of-two.tsx";
import { ToolbarOverAText } from "./examples/over-a-text.tsx";
import { ToolbarScrolled } from "./examples/scrolled.tsx";

/** The size of the tools of a case, and of the icon each shows. */
type Size = "md" | "sm" | "xs";

const ICON_SIZES = { md: "size-5", sm: "size-4", xs: "size-3.5" } as const;

const PATHS = {
  bold: "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z",
  bullets: "M6 4h7.5M6 8h7.5M6 12h7.5M2.75 4h.01M2.75 8h.01M2.75 12h.01",
  code: "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5",
  heading: "M4 3v10M12 3v10M4 8h8",
  italic: "M7 3h5M4 13h5M9.5 3l-3 10",
  quote: "M3 4v8M6.5 5h7M6.5 8h7M6.5 11h4.5",
  redo: "M13 6.5H6.5a3.5 3.5 0 0 0 0 7H10M13 6.5l-3-3M13 6.5l-3 3",
  undo: "M3 6.5h6.5a3.5 3.5 0 0 1 0 7H6M3 6.5l3-3M3 6.5l3 3",
} as const;

/** A line icon of these cases, at the size of its tool. */
function icon(name: keyof typeof PATHS, size: Size): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={ICON_SIZES[size]}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

/** What a case hands a tool to call: a case is drawn with fixed props, so a press changes nothing. */
function keep(): void {
  // A case stays as it is drawn.
}

/** A tool that does something: an icon button of `size`, disabled when told. */
function action(
  name: "redo" | "undo",
  label: string,
  look: { readonly disabled?: boolean; readonly size: Size },
): ReactNode {
  return (
    <IconButton disabled={look.disabled} label={label} size={look.size}>
      {icon(name, look.size)}
    </IconButton>
  );
}

/** A tool that is on or off: a toggle button of `size` that shows its icon alone. */
function format(
  name: keyof typeof PATHS,
  label: string,
  look: { readonly pressed?: boolean; readonly size: Size },
): ReactNode {
  return (
    <ToggleButton
      icon={icon(name, look.size)}
      label={label}
      labelHidden
      onPressedChange={keep}
      pressed={look.pressed === true}
      size={look.size}
    />
  );
}

/** The tools of a text, of `size`: two that do something, then two sets of formats, with a line before each set. */
function tools(size: Size, redone = false): ReactNode {
  return (
    <>
      {action("undo", "Hoàn tác", { size })}
      {action("redo", "Làm lại", { disabled: redone, size })}
      <ToolbarSeparator />
      {format("bold", "Chữ đậm", { pressed: true, size })}
      {format("italic", "Chữ nghiêng", { size })}
      {format("code", "Mã nguồn", { size })}
      <ToolbarSeparator />
      {format("quote", "Trích dẫn", { size })}
      {format("bullets", "Danh sách", { pressed: true, size })}
    </>
  );
}

const cases: Cases = [
  exampleOf("formatting", <ToolbarFormatting />),
  exampleOf("over-a-text", <ToolbarOverAText />),
  exampleOf("scrolled", <ToolbarScrolled />),
  caseOf("xs", <Toolbar label="Định dạng, cỡ nhỏ nhất">{tools("xs")}</Toolbar>),
  caseOf("sm", <Toolbar label="Định dạng, cỡ nhỏ">{tools("sm")}</Toolbar>),
  caseOf("md", <Toolbar label="Định dạng">{tools("md")}</Toolbar>),
  caseOf(
    "with-disabled",
    <Toolbar label="Định dạng khi chưa có gì để làm lại">
      {tools("sm", true)}
    </Toolbar>,
  ),
  caseOf(
    "wrapped",
    <div className="w-40">
      <Toolbar label="Định dạng trong cột hẹp">{tools("sm")}</Toolbar>
    </div>,
  ),
  caseOf(
    "scroll",
    <div className="w-40">
      <Toolbar label="Định dạng trên một dòng" overflow="scroll">
        {tools("sm")}
      </Toolbar>
    </div>,
  ),
  caseOf(
    "stacked-accents",
    <Toolbar label="ẤỄỖỰ ấễỗự: định dạng" overflow="scroll">
      <ToggleButton label="Ấn định" onPressedChange={keep} pressed size="sm" />
      <ToggleButton
        label="Ễnh ương"
        onPressedChange={keep}
        pressed={false}
        size="sm"
      />
      <ToggleButton
        label="Ỗ ỷ ự"
        onPressedChange={keep}
        pressed={false}
        size="sm"
      />
    </Toolbar>,
  ),
  caseOf(
    "with-menu",
    <Toolbar label="Định dạng có trình đơn">
      {action("undo", "Hoàn tác", { size: "sm" })}
      <Menu
        trigger={
          <IconButton label="Cấp tiêu đề" size="sm">
            {icon("heading", "sm")}
          </IconButton>
        }
      >
        <MenuItem onSelect={keep}>Tiêu đề lớn</MenuItem>
        <MenuItem onSelect={keep}>Tiêu đề nhỏ</MenuItem>
      </Menu>
      {format("bold", "Chữ đậm", { pressed: true, size: "sm" })}
    </Toolbar>,
  ),
  exampleOf("of-two", <ToolbarOfTwo />),
];

export { cases };
