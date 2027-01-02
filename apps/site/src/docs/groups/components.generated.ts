// Written by `pnpm registry --update` from what is on disk, and compared by
// `pnpm check`. It is not edited by hand.
import type { DocGroup } from "@/docs/doc-page.ts";

import Accordion from "@docs/components/accordion.md";
import Avatar from "@docs/components/avatar.md";
import AvatarGroup from "@docs/components/avatar-group.md";
import Badge from "@docs/components/badge.md";
import Banner from "@docs/components/banner.md";
import Breadcrumb from "@docs/components/breadcrumb.md";
import Button from "@docs/components/button.md";
import Card from "@docs/components/card.md";
import Checkbox from "@docs/components/checkbox.md";
import Combobox from "@docs/components/combobox.md";
import CommandPalette from "@docs/components/command-palette.md";
import CopyButton from "@docs/components/copy-button.md";
import DataTable from "@docs/components/data-table.md";
import Dialog from "@docs/components/dialog.md";
import FileUpload from "@docs/components/file-upload.md";
import IconButton from "@docs/components/icon-button.md";
import Kbd from "@docs/components/kbd.md";
import Menu from "@docs/components/menu.md";
import NumberField from "@docs/components/number-field.md";
import Pagination from "@docs/components/pagination.md";
import Panel from "@docs/components/panel.md";
import PasswordField from "@docs/components/password-field.md";
import Popover from "@docs/components/popover.md";
import ProgressBar from "@docs/components/progress-bar.md";
import QrCode from "@docs/components/qr-code.md";
import RadioGroup from "@docs/components/radio-group.md";
import SearchField from "@docs/components/search-field.md";
import SegmentedControl from "@docs/components/segmented-control.md";
import Select from "@docs/components/select.md";
import Sheet from "@docs/components/sheet.md";
import Sidebar from "@docs/components/sidebar.md";
import Skeleton from "@docs/components/skeleton.md";
import Slider from "@docs/components/slider.md";
import Spinner from "@docs/components/spinner.md";
import SplitButton from "@docs/components/split-button.md";
import StatusScreen from "@docs/components/status-screen.md";
import Switch from "@docs/components/switch.md";
import Table from "@docs/components/table.md";
import Tabs from "@docs/components/tabs.md";
import TextField from "@docs/components/text-field.md";
import Textarea from "@docs/components/textarea.md";
import Toast from "@docs/components/toast.md";
import ToggleButton from "@docs/components/toggle-button.md";
import Toolbar from "@docs/components/toolbar.md";
import Tooltip from "@docs/components/tooltip.md";
import VirtualDataTable from "@docs/components/virtual-data-table.md";

/**
 * The pages of the components, each group under its heading, in the
 * order that `components-order.ts` gives them.
 */
const COMPONENT_GROUPS: readonly DocGroup[] = [
  {
    name: "Actions",
    pages: [
      { Content: Button, slug: "components/button" },
      { Content: IconButton, slug: "components/icon-button" },
      { Content: CopyButton, slug: "components/copy-button" },
      { Content: SplitButton, slug: "components/split-button" },
      { Content: ToggleButton, slug: "components/toggle-button" },
      { Content: Toolbar, slug: "components/toolbar" },
    ],
  },
  {
    name: "Forms",
    pages: [
      { Content: TextField, slug: "components/text-field" },
      { Content: NumberField, slug: "components/number-field" },
      { Content: PasswordField, slug: "components/password-field" },
      { Content: SearchField, slug: "components/search-field" },
      { Content: Textarea, slug: "components/textarea" },
      { Content: Checkbox, slug: "components/checkbox" },
      { Content: RadioGroup, slug: "components/radio-group" },
      { Content: Select, slug: "components/select" },
      { Content: Combobox, slug: "components/combobox" },
      { Content: SegmentedControl, slug: "components/segmented-control" },
      { Content: Switch, slug: "components/switch" },
      { Content: Slider, slug: "components/slider" },
      { Content: FileUpload, slug: "components/file-upload" },
    ],
  },
  {
    name: "Feedback",
    pages: [
      { Content: Banner, slug: "components/banner" },
      { Content: Toast, slug: "components/toast" },
      { Content: ProgressBar, slug: "components/progress-bar" },
      { Content: Spinner, slug: "components/spinner" },
      { Content: Skeleton, slug: "components/skeleton" },
      { Content: StatusScreen, slug: "components/status-screen" },
    ],
  },
  {
    name: "Overlays",
    pages: [
      { Content: Dialog, slug: "components/dialog" },
      { Content: Sheet, slug: "components/sheet" },
      { Content: Popover, slug: "components/popover" },
      { Content: Panel, slug: "components/panel" },
      { Content: Menu, slug: "components/menu" },
      { Content: CommandPalette, slug: "components/command-palette" },
      { Content: Tooltip, slug: "components/tooltip" },
    ],
  },
  {
    name: "Data display",
    pages: [
      { Content: Accordion, slug: "components/accordion" },
      { Content: Avatar, slug: "components/avatar" },
      { Content: AvatarGroup, slug: "components/avatar-group" },
      { Content: Badge, slug: "components/badge" },
      { Content: Card, slug: "components/card" },
      { Content: DataTable, slug: "components/data-table" },
      { Content: VirtualDataTable, slug: "components/virtual-data-table" },
      { Content: Kbd, slug: "components/kbd" },
      { Content: QrCode, slug: "components/qr-code" },
      { Content: Table, slug: "components/table" },
    ],
  },
  {
    name: "Navigation",
    pages: [
      { Content: Breadcrumb, slug: "components/breadcrumb" },
      { Content: Pagination, slug: "components/pagination" },
      { Content: Sidebar, slug: "components/sidebar" },
      { Content: Tabs, slug: "components/tabs" },
    ],
  },
];

export { COMPONENT_GROUPS };
