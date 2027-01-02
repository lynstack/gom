"use client";

// Written by `pnpm registry --update` from what is on disk, and compared by
// `pnpm check`. It is not edited by hand.
import type { Drawer } from "@/cases/drawer.tsx";
import { drawerOf } from "@/cases/drawer.tsx";
import dynamic from "next/dynamic";

/**
 * What draws a case of each component of the React binding, by the
 * component's name: every folder of the binding that holds a
 * `<name>.cases.tsx`. The cases of a component are a module of their
 * own, which a page loads when it draws one of them.
 */
const DRAWERS: Readonly<Record<string, Drawer>> = {
  accordion: dynamic(async () => {
    const { cases } = await import("@cases/accordion/accordion.cases.tsx");
    return drawerOf(cases);
  }),
  avatar: dynamic(async () => {
    const { cases } = await import("@cases/avatar/avatar.cases.tsx");
    return drawerOf(cases);
  }),
  "avatar-group": dynamic(async () => {
    const { cases } =
      await import("@cases/avatar-group/avatar-group.cases.tsx");
    return drawerOf(cases);
  }),
  badge: dynamic(async () => {
    const { cases } = await import("@cases/badge/badge.cases.tsx");
    return drawerOf(cases);
  }),
  banner: dynamic(async () => {
    const { cases } = await import("@cases/banner/banner.cases.tsx");
    return drawerOf(cases);
  }),
  breadcrumb: dynamic(async () => {
    const { cases } = await import("@cases/breadcrumb/breadcrumb.cases.tsx");
    return drawerOf(cases);
  }),
  button: dynamic(async () => {
    const { cases } = await import("@cases/button/button.cases.tsx");
    return drawerOf(cases);
  }),
  card: dynamic(async () => {
    const { cases } = await import("@cases/card/card.cases.tsx");
    return drawerOf(cases);
  }),
  checkbox: dynamic(async () => {
    const { cases } = await import("@cases/checkbox/checkbox.cases.tsx");
    return drawerOf(cases);
  }),
  combobox: dynamic(async () => {
    const { cases } = await import("@cases/combobox/combobox.cases.tsx");
    return drawerOf(cases);
  }),
  "command-palette": dynamic(async () => {
    const { cases } =
      await import("@cases/command-palette/command-palette.cases.tsx");
    return drawerOf(cases);
  }),
  "copy-button": dynamic(async () => {
    const { cases } = await import("@cases/copy-button/copy-button.cases.tsx");
    return drawerOf(cases);
  }),
  "data-table": dynamic(async () => {
    const { cases } = await import("@cases/data-table/data-table.cases.tsx");
    return drawerOf(cases);
  }),
  dialog: dynamic(async () => {
    const { cases } = await import("@cases/dialog/dialog.cases.tsx");
    return drawerOf(cases);
  }),
  "file-upload": dynamic(async () => {
    const { cases } = await import("@cases/file-upload/file-upload.cases.tsx");
    return drawerOf(cases);
  }),
  "icon-button": dynamic(async () => {
    const { cases } = await import("@cases/icon-button/icon-button.cases.tsx");
    return drawerOf(cases);
  }),
  kbd: dynamic(async () => {
    const { cases } = await import("@cases/kbd/kbd.cases.tsx");
    return drawerOf(cases);
  }),
  menu: dynamic(async () => {
    const { cases } = await import("@cases/menu/menu.cases.tsx");
    return drawerOf(cases);
  }),
  "number-field": dynamic(async () => {
    const { cases } =
      await import("@cases/number-field/number-field.cases.tsx");
    return drawerOf(cases);
  }),
  pagination: dynamic(async () => {
    const { cases } = await import("@cases/pagination/pagination.cases.tsx");
    return drawerOf(cases);
  }),
  panel: dynamic(async () => {
    const { cases } = await import("@cases/panel/panel.cases.tsx");
    return drawerOf(cases);
  }),
  "password-field": dynamic(async () => {
    const { cases } =
      await import("@cases/password-field/password-field.cases.tsx");
    return drawerOf(cases);
  }),
  popover: dynamic(async () => {
    const { cases } = await import("@cases/popover/popover.cases.tsx");
    return drawerOf(cases);
  }),
  "progress-bar": dynamic(async () => {
    const { cases } =
      await import("@cases/progress-bar/progress-bar.cases.tsx");
    return drawerOf(cases);
  }),
  "qr-code": dynamic(async () => {
    const { cases } = await import("@cases/qr-code/qr-code.cases.tsx");
    return drawerOf(cases);
  }),
  "radio-group": dynamic(async () => {
    const { cases } = await import("@cases/radio-group/radio-group.cases.tsx");
    return drawerOf(cases);
  }),
  "search-field": dynamic(async () => {
    const { cases } =
      await import("@cases/search-field/search-field.cases.tsx");
    return drawerOf(cases);
  }),
  "segmented-control": dynamic(async () => {
    const { cases } =
      await import("@cases/segmented-control/segmented-control.cases.tsx");
    return drawerOf(cases);
  }),
  select: dynamic(async () => {
    const { cases } = await import("@cases/select/select.cases.tsx");
    return drawerOf(cases);
  }),
  sheet: dynamic(async () => {
    const { cases } = await import("@cases/sheet/sheet.cases.tsx");
    return drawerOf(cases);
  }),
  sidebar: dynamic(async () => {
    const { cases } = await import("@cases/sidebar/sidebar.cases.tsx");
    return drawerOf(cases);
  }),
  skeleton: dynamic(async () => {
    const { cases } = await import("@cases/skeleton/skeleton.cases.tsx");
    return drawerOf(cases);
  }),
  slider: dynamic(async () => {
    const { cases } = await import("@cases/slider/slider.cases.tsx");
    return drawerOf(cases);
  }),
  spinner: dynamic(async () => {
    const { cases } = await import("@cases/spinner/spinner.cases.tsx");
    return drawerOf(cases);
  }),
  "split-button": dynamic(async () => {
    const { cases } =
      await import("@cases/split-button/split-button.cases.tsx");
    return drawerOf(cases);
  }),
  "status-screen": dynamic(async () => {
    const { cases } =
      await import("@cases/status-screen/status-screen.cases.tsx");
    return drawerOf(cases);
  }),
  switch: dynamic(async () => {
    const { cases } = await import("@cases/switch/switch.cases.tsx");
    return drawerOf(cases);
  }),
  table: dynamic(async () => {
    const { cases } = await import("@cases/table/table.cases.tsx");
    return drawerOf(cases);
  }),
  tabs: dynamic(async () => {
    const { cases } = await import("@cases/tabs/tabs.cases.tsx");
    return drawerOf(cases);
  }),
  "text-field": dynamic(async () => {
    const { cases } = await import("@cases/text-field/text-field.cases.tsx");
    return drawerOf(cases);
  }),
  textarea: dynamic(async () => {
    const { cases } = await import("@cases/textarea/textarea.cases.tsx");
    return drawerOf(cases);
  }),
  toast: dynamic(async () => {
    const { cases } = await import("@cases/toast/toast.cases.tsx");
    return drawerOf(cases);
  }),
  "toggle-button": dynamic(async () => {
    const { cases } =
      await import("@cases/toggle-button/toggle-button.cases.tsx");
    return drawerOf(cases);
  }),
  toolbar: dynamic(async () => {
    const { cases } = await import("@cases/toolbar/toolbar.cases.tsx");
    return drawerOf(cases);
  }),
  tooltip: dynamic(async () => {
    const { cases } = await import("@cases/tooltip/tooltip.cases.tsx");
    return drawerOf(cases);
  }),
  "virtual-data-table": dynamic(async () => {
    const { cases } =
      await import("@cases/virtual-data-table/virtual-data-table.cases.tsx");
    return drawerOf(cases);
  }),
};

export { DRAWERS };
