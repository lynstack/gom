import type {
  CommandPaletteItem,
  CommandPaletteItemGroup,
} from "@lynstack/gom-react/command-palette";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { Held } from "./command-palette-held.cases.tsx";
import { MoonIcon } from "@lynstack/gom-react/icons/moon";
import { PlusIcon } from "@lynstack/gom-react/icons/plus";
import type { ReactNode } from "react";
import { UploadIcon } from "@lynstack/gom-react/icons/upload";

function run(): void {
  // A case does nothing with a command.
}

/** Commands and pages in groups, with all that an item may have. */
const EVERYTHING: readonly CommandPaletteItemGroup[] = [
  {
    items: [
      {
        icon: <PlusIcon />,
        label: "Tạo dự án mới",
        onSelect: run,
        shortcut: ["⌘", "N"],
        value: "tao",
      },
      {
        icon: <PlusIcon />,
        keywords: ["thành viên"],
        label: "Mời người vào nhóm",
        onSelect: run,
        value: "moi",
      },
      {
        description: "Cần quyền quản lý",
        disabled: true,
        icon: <UploadIcon />,
        label: "Xuất hoá đơn tháng này",
        onSelect: run,
        value: "xuat",
      },
    ],
    label: "Tạo mới",
  },
  {
    items: [
      {
        href: "#du-an",
        icon: <FileIcon />,
        label: "Dự án",
        shortcut: ["G", "D"],
        value: "du-an",
      },
      {
        href: "#cai-dat",
        icon: <FileIcon />,
        label: "Cài đặt",
        value: "cai-dat",
      },
    ],
    label: "Đi tới",
  },
  {
    items: [
      {
        icon: <MoonIcon />,
        keywords: ["dark", "theme"],
        label: "Đổi sang giao diện tối",
        onSelect: run,
        value: "toi",
      },
    ],
    label: "Giao diện",
  },
];

/** Letters with a mark over another, in every text that an item has. */
const STACKED: readonly CommandPaletteItemGroup[] = [
  {
    items: [
      {
        description: "Khách hàng ở Bình Thạnh, thêm từ tuần trước",
        label: "NGUYỄN THỊ NGỌC ỄNH, đường Nguyễn Hữu Cảnh",
        onSelect: run,
        shortcut: ["Ctrl", "Shift", "N"],
        value: "enh",
      },
      {
        description: "Ấ, Ễ, ỗ, ự",
        label: "ĐỖ QUYÊN: ẤỄỖỰ",
        onSelect: run,
        value: "quyen",
      },
    ],
    label: "Ấn phẩm (Ấ, Ễ, ỗ, ự)",
  },
];

/** How many pages the long list has: more than the window shows. */
const PAGES = 30;

/** Pages in no group, more than the window shows. */
const LONG: readonly CommandPaletteItem[] = Array.from(
  { length: PAGES },
  (_none: unknown, index: number) => ({
    href: `#trang-${index + 1}`,
    label: `Trang ${index + 1}`,
    value: `trang-${index + 1}`,
  }),
);

/**
 * What the cases of a command palette that its tests alone drive draw,
 * in Vietnamese, each behind the button that opens it.
 */
const everything: ReactNode = (
  <Held footer="Gõ không cần dấu" items={EVERYTHING} />
);
const stackedAccents: ReactNode = <Held footer="Ấ, Ễ, ỗ, ự" items={STACKED} />;
const longList: ReactNode = <Held items={LONG} />;
const loading: ReactNode = <Held items={[]} loadingText="Đang tìm…" />;
const loadingMore: ReactNode = (
  <Held items={EVERYTHING} loadingText="Đang tìm thêm…" />
);

export { everything, loading, loadingMore, longList, stackedAccents };
