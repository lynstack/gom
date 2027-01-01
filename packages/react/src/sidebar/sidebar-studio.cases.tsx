import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
  SidebarSubmenu,
} from "@lynstack/gom-react/sidebar";
import { Avatar } from "@lynstack/gom-react/avatar";
import { Button } from "@lynstack/gom-react/button";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { useState } from "react";

/** What a case gives the sidebar that the cases share. */
interface StudioProps {
  /** Whether it is collapsed at first. */
  readonly collapsed?: boolean | undefined;
  /** The name of the navigation, which no two cases share on the page of them all. */
  readonly label: string;
  /** How many more rows its second group has, so that it scrolls. */
  readonly more?: number | undefined;
  /** The address of the page that is open at first. */
  readonly page: string;
  /** Whether the pages under a row are open at first. */
  readonly unfolded?: boolean | undefined;
}

/** A page of the workshop, as the sidebar lists it. */
interface Page {
  readonly count?: number | undefined;
  readonly href: string;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly name: string;
}

/** Where the person is: the page that is open, and what opens another. */
interface Place {
  readonly handleFollow: (href: string) => void;
  readonly open: string;
}

const FIRST: readonly Page[] = [
  { count: 12, href: "#hop-thu", icon: <InboxIcon />, name: "Hộp thư" },
  { href: "#viec", icon: <FileIcon />, name: "Việc của tôi" },
];
const GLAZES: readonly Page[] = [
  { href: "#men-lam", name: "Men lam" },
  { count: 3, href: "#men-ran", name: "Men rạn" },
];
const KILNS: Page = {
  href: "#lo",
  icon: <FlameIcon />,
  name: "Lò và nhiệt độ của những mẻ nung trong năm ngoái",
};
const HELP: Page = { href: "#giup", icon: <HelpIcon />, name: "Trợ giúp" };

/** As many pages as asked, for a sidebar that scrolls. */
function morePages(length: number): readonly Page[] {
  return Array.from({ length }, (_page: unknown, at: number) => ({
    href: `#me-${at + 1}`,
    icon: <FlameIcon />,
    name: `Mẻ nung ${at + 1}`,
  }));
}

/** The links to some pages. */
function linksTo(pages: readonly Page[], place: Place): ReactNode {
  return pages.map((page: Page) => (
    <SidebarLink
      count={page.count}
      current={page.href === place.open}
      href={page.href}
      icon={page.icon}
      key={page.href}
      onFollow={place.handleFollow}
    >
      {page.name}
    </SidebarLink>
  ));
}

/** The pages of the workshop, one of them a row that opens its own. */
function workshop(props: StudioProps, place: Place): ReactNode {
  return (
    <SidebarGroup label="Xưởng">
      <SidebarSubmenu
        defaultOpen={props.unfolded ?? true}
        icon={<FileIcon />}
        label="Công thức men"
      >
        {linksTo(GLAZES, place)}
      </SidebarSubmenu>
      {linksTo([KILNS, ...morePages(props.more ?? 0)], place)}
    </SidebarGroup>
  );
}

/** The account, with its menu. */
function account(place: Place): ReactNode {
  return (
    <Menu
      trigger={
        <SidebarButton icon={<Avatar identity={2} initials="AL" />}>
          Nguyễn Ánh Lan
        </SidebarButton>
      }
    >
      <MenuItem
        onSelect={() => {
          place.handleFollow("#cai-dat");
        }}
      >
        Cài đặt
      </MenuItem>
      <MenuItem
        onSelect={() => {
          place.handleFollow("#dang-xuat");
        }}
      >
        Đăng xuất
      </MenuItem>
    </Menu>
  );
}

/** What the sidebar holds. */
function parts(props: StudioProps, place: Place): ReactNode {
  return (
    <>
      <SidebarHeader icon={<FlameIcon className="size-6 text-primary" />}>
        Xưởng Gốm Ễnh Ương
      </SidebarHeader>
      <SidebarBody>
        <SidebarGroup>{linksTo(FIRST, place)}</SidebarGroup>
        {workshop(props, place)}
      </SidebarBody>
      <SidebarFooter>
        {linksTo([HELP], place)}
        {account(place)}
      </SidebarFooter>
    </>
  );
}

/** A workshop's app: its sidebar, beside a page that says which address is open. */
function Studio(props: StudioProps): ReactNode {
  const { label } = props;
  const [at, setAt] = useState(props.page);
  const [collapsed, setCollapsed] = useState(props.collapsed ?? false);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-140 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Đóng"
        collapseLabel="Thu gọn"
        collapsed={collapsed}
        expandLabel="Mở rộng"
        label={label}
        onCollapsedChange={setCollapsed}
        onOpenChange={setOpen}
        open={open}
      >
        {parts(props, { handleFollow: setAt, open: at })}
      </Sidebar>
      <div className="min-w-0 p-4">
        <Button
          className="md:hidden"
          onClick={() => {
            setOpen(true);
          }}
        >
          Mở {label}
        </Button>
        <p className="py-2 text-sm">Đang mở {at}</p>
      </div>
    </div>
  );
}

export { Studio };
