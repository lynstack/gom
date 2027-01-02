// Written by `pnpm registry --update` from what is on disk, and compared by
// `pnpm check`. It is not edited by hand.
import { AlertIcon } from "@lynstack/gom-react/icons/alert";
import { BoldIcon } from "@lynstack/gom-react/icons/bold";
import { CheckIcon } from "@lynstack/gom-react/icons/check";
import { ChevronDownIcon } from "@lynstack/gom-react/icons/chevron-down";
import { ChevronRightIcon } from "@lynstack/gom-react/icons/chevron-right";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { CodeBlockIcon } from "@lynstack/gom-react/icons/code-block";
import { CodeIcon } from "@lynstack/gom-react/icons/code";
import { CopyIcon } from "@lynstack/gom-react/icons/copy";
import { DownloadIcon } from "@lynstack/gom-react/icons/download";
import { EyeIcon } from "@lynstack/gom-react/icons/eye";
import { EyeOffIcon } from "@lynstack/gom-react/icons/eye-off";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlagIcon } from "@lynstack/gom-react/icons/flag";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { HeadingIcon } from "@lynstack/gom-react/icons/heading";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import type { IconProps } from "@lynstack/gom-react/icons/alert";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { IndentIcon } from "@lynstack/gom-react/icons/indent";
import { InfoIcon } from "@lynstack/gom-react/icons/info";
import { ItalicIcon } from "@lynstack/gom-react/icons/italic";
import { KeyboardHideIcon } from "@lynstack/gom-react/icons/keyboard-hide";
import { LinkIcon } from "@lynstack/gom-react/icons/link";
import { ListIcon } from "@lynstack/gom-react/icons/list";
import { ListOrderedIcon } from "@lynstack/gom-react/icons/list-ordered";
import { ListTodoIcon } from "@lynstack/gom-react/icons/list-todo";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import { MarkdownIcon } from "@lynstack/gom-react/icons/markdown";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import { MinusIcon } from "@lynstack/gom-react/icons/minus";
import { MonitorIcon } from "@lynstack/gom-react/icons/monitor";
import { MoonIcon } from "@lynstack/gom-react/icons/moon";
import { MoreIcon } from "@lynstack/gom-react/icons/more";
import { OutdentIcon } from "@lynstack/gom-react/icons/outdent";
import { PanelIcon } from "@lynstack/gom-react/icons/panel";
import { PaperclipIcon } from "@lynstack/gom-react/icons/paperclip";
import { PlusIcon } from "@lynstack/gom-react/icons/plus";
import { QrCodeIcon } from "@lynstack/gom-react/icons/qr-code";
import { QuoteIcon } from "@lynstack/gom-react/icons/quote";
import type { ReactNode } from "react";
import { RedoIcon } from "@lynstack/gom-react/icons/redo";
import { RefreshIcon } from "@lynstack/gom-react/icons/refresh";
import { RenewIcon } from "@lynstack/gom-react/icons/renew";
import { SearchIcon } from "@lynstack/gom-react/icons/search";
import { ShareIcon } from "@lynstack/gom-react/icons/share";
import { SlidersIcon } from "@lynstack/gom-react/icons/sliders";
import { StrikethroughIcon } from "@lynstack/gom-react/icons/strikethrough";
import { SunIcon } from "@lynstack/gom-react/icons/sun";
import { TableIcon } from "@lynstack/gom-react/icons/table";
import { TransferIcon } from "@lynstack/gom-react/icons/transfer";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";
import { UndoIcon } from "@lynstack/gom-react/icons/undo";
import { UnlinkIcon } from "@lynstack/gom-react/icons/unlink";
import { UploadIcon } from "@lynstack/gom-react/icons/upload";
import { XIcon } from "@lynstack/gom-react/icons/x";

/** Each icon of the React binding, after the name of its module, in the order of the alphabet. */
const ICONS: readonly (readonly [string, (props: IconProps) => ReactNode])[] = [
  ["alert", AlertIcon],
  ["bold", BoldIcon],
  ["check", CheckIcon],
  ["chevron-down", ChevronDownIcon],
  ["chevron-right", ChevronRightIcon],
  ["clock", ClockIcon],
  ["code", CodeIcon],
  ["code-block", CodeBlockIcon],
  ["copy", CopyIcon],
  ["download", DownloadIcon],
  ["eye", EyeIcon],
  ["eye-off", EyeOffIcon],
  ["file", FileIcon],
  ["flag", FlagIcon],
  ["flame", FlameIcon],
  ["heading", HeadingIcon],
  ["help", HelpIcon],
  ["inbox", InboxIcon],
  ["indent", IndentIcon],
  ["info", InfoIcon],
  ["italic", ItalicIcon],
  ["keyboard-hide", KeyboardHideIcon],
  ["link", LinkIcon],
  ["list", ListIcon],
  ["list-ordered", ListOrderedIcon],
  ["list-todo", ListTodoIcon],
  ["lock", LockIcon],
  ["mail", MailIcon],
  ["markdown", MarkdownIcon],
  ["menu", MenuIcon],
  ["minus", MinusIcon],
  ["monitor", MonitorIcon],
  ["moon", MoonIcon],
  ["more", MoreIcon],
  ["outdent", OutdentIcon],
  ["panel", PanelIcon],
  ["paperclip", PaperclipIcon],
  ["plus", PlusIcon],
  ["qr-code", QrCodeIcon],
  ["quote", QuoteIcon],
  ["redo", RedoIcon],
  ["refresh", RefreshIcon],
  ["renew", RenewIcon],
  ["search", SearchIcon],
  ["share", ShareIcon],
  ["sliders", SlidersIcon],
  ["strikethrough", StrikethroughIcon],
  ["sun", SunIcon],
  ["table", TableIcon],
  ["transfer", TransferIcon],
  ["trash", TrashIcon],
  ["undo", UndoIcon],
  ["unlink", UnlinkIcon],
  ["upload", UploadIcon],
  ["x", XIcon],
];

export { ICONS };
