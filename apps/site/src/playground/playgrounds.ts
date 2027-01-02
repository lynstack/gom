import type { ComponentType } from "react";
import type { PlaygroundProps } from "@/playground/control.ts";
import dynamic from "next/dynamic";

/**
 * The playground of each component, by the component's name: a module of
 * its own in `definitions`, which a page loads when it shows it.
 * `playground.test.ts` fails for a component that is not named here.
 */
const PLAYGROUNDS: Readonly<Record<string, ComponentType<PlaygroundProps>>> = {
  accordion: dynamic(async () => {
    const loaded = await import("@/playground/definitions/accordion.tsx");
    return loaded.AccordionPlayground;
  }),
  avatar: dynamic(async () => {
    const loaded = await import("@/playground/definitions/avatar.tsx");
    return loaded.AvatarPlayground;
  }),
  "avatar-group": dynamic(async () => {
    const loaded = await import("@/playground/definitions/avatar-group.tsx");
    return loaded.AvatarGroupPlayground;
  }),
  badge: dynamic(async () => {
    const loaded = await import("@/playground/definitions/badge.tsx");
    return loaded.BadgePlayground;
  }),
  banner: dynamic(async () => {
    const loaded = await import("@/playground/definitions/banner.tsx");
    return loaded.BannerPlayground;
  }),
  breadcrumb: dynamic(async () => {
    const loaded = await import("@/playground/definitions/breadcrumb.tsx");
    return loaded.BreadcrumbPlayground;
  }),
  button: dynamic(async () => {
    const loaded = await import("@/playground/definitions/button.tsx");
    return loaded.ButtonPlayground;
  }),
  card: dynamic(async () => {
    const loaded = await import("@/playground/definitions/card.tsx");
    return loaded.CardPlayground;
  }),
  checkbox: dynamic(async () => {
    const loaded = await import("@/playground/definitions/checkbox.tsx");
    return loaded.CheckboxPlayground;
  }),
  combobox: dynamic(async () => {
    const loaded = await import("@/playground/definitions/combobox.tsx");
    return loaded.ComboboxPlayground;
  }),
  "command-palette": dynamic(async () => {
    const loaded = await import("@/playground/definitions/command-palette.tsx");
    return loaded.CommandPalettePlayground;
  }),
  "copy-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/copy-button.tsx");
    return loaded.CopyButtonPlayground;
  }),
  "data-table": dynamic(async () => {
    const loaded = await import("@/playground/definitions/data-table.tsx");
    return loaded.DataTablePlayground;
  }),
  dialog: dynamic(async () => {
    const loaded = await import("@/playground/definitions/dialog.tsx");
    return loaded.DialogPlayground;
  }),
  "file-upload": dynamic(async () => {
    const loaded = await import("@/playground/definitions/file-upload.tsx");
    return loaded.FileUploadPlayground;
  }),
  "icon-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/icon-button.tsx");
    return loaded.IconButtonPlayground;
  }),
  kbd: dynamic(async () => {
    const loaded = await import("@/playground/definitions/kbd.tsx");
    return loaded.KbdPlayground;
  }),
  menu: dynamic(async () => {
    const loaded = await import("@/playground/definitions/menu.tsx");
    return loaded.MenuPlayground;
  }),
  "number-field": dynamic(async () => {
    const loaded = await import("@/playground/definitions/number-field.tsx");
    return loaded.NumberFieldPlayground;
  }),
  pagination: dynamic(async () => {
    const loaded = await import("@/playground/definitions/pagination.tsx");
    return loaded.PaginationPlayground;
  }),
  panel: dynamic(async () => {
    const loaded = await import("@/playground/definitions/panel.tsx");
    return loaded.PanelPlayground;
  }),
  "password-field": dynamic(async () => {
    const loaded = await import("@/playground/definitions/password-field.tsx");
    return loaded.PasswordFieldPlayground;
  }),
  popover: dynamic(async () => {
    const loaded = await import("@/playground/definitions/popover.tsx");
    return loaded.PopoverPlayground;
  }),
  "progress-bar": dynamic(async () => {
    const loaded = await import("@/playground/definitions/progress-bar.tsx");
    return loaded.ProgressBarPlayground;
  }),
  "qr-code": dynamic(async () => {
    const loaded = await import("@/playground/definitions/qr-code.tsx");
    return loaded.QrCodePlayground;
  }),
  "radio-group": dynamic(async () => {
    const loaded = await import("@/playground/definitions/radio-group.tsx");
    return loaded.RadioGroupPlayground;
  }),
  "search-field": dynamic(async () => {
    const loaded = await import("@/playground/definitions/search-field.tsx");
    return loaded.SearchFieldPlayground;
  }),
  "segmented-control": dynamic(async () => {
    const loaded =
      await import("@/playground/definitions/segmented-control.tsx");
    return loaded.SegmentedControlPlayground;
  }),
  select: dynamic(async () => {
    const loaded = await import("@/playground/definitions/select.tsx");
    return loaded.SelectPlayground;
  }),
  sheet: dynamic(async () => {
    const loaded = await import("@/playground/definitions/sheet.tsx");
    return loaded.SheetPlayground;
  }),
  sidebar: dynamic(async () => {
    const loaded = await import("@/playground/definitions/sidebar.tsx");
    return loaded.SidebarPlayground;
  }),
  skeleton: dynamic(async () => {
    const loaded = await import("@/playground/definitions/skeleton.tsx");
    return loaded.SkeletonPlayground;
  }),
  slider: dynamic(async () => {
    const loaded = await import("@/playground/definitions/slider.tsx");
    return loaded.SliderPlayground;
  }),
  spinner: dynamic(async () => {
    const loaded = await import("@/playground/definitions/spinner.tsx");
    return loaded.SpinnerPlayground;
  }),
  "split-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/split-button.tsx");
    return loaded.SplitButtonPlayground;
  }),
  "status-screen": dynamic(async () => {
    const loaded = await import("@/playground/definitions/status-screen.tsx");
    return loaded.StatusScreenPlayground;
  }),
  switch: dynamic(async () => {
    const loaded = await import("@/playground/definitions/switch.tsx");
    return loaded.SwitchPlayground;
  }),
  table: dynamic(async () => {
    const loaded = await import("@/playground/definitions/table.tsx");
    return loaded.TablePlayground;
  }),
  tabs: dynamic(async () => {
    const loaded = await import("@/playground/definitions/tabs.tsx");
    return loaded.TabsPlayground;
  }),
  "text-field": dynamic(async () => {
    const loaded = await import("@/playground/definitions/text-field.tsx");
    return loaded.TextFieldPlayground;
  }),
  textarea: dynamic(async () => {
    const loaded = await import("@/playground/definitions/textarea.tsx");
    return loaded.TextareaPlayground;
  }),
  toast: dynamic(async () => {
    const loaded = await import("@/playground/definitions/toast.tsx");
    return loaded.ToastPlayground;
  }),
  "toggle-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/toggle-button.tsx");
    return loaded.ToggleButtonPlayground;
  }),
  toolbar: dynamic(async () => {
    const loaded = await import("@/playground/definitions/toolbar.tsx");
    return loaded.ToolbarPlayground;
  }),
  tooltip: dynamic(async () => {
    const loaded = await import("@/playground/definitions/tooltip.tsx");
    return loaded.TooltipPlayground;
  }),
  "virtual-data-table": dynamic(async () => {
    const loaded =
      await import("@/playground/definitions/virtual-data-table.tsx");
    return loaded.VirtualDataTablePlayground;
  }),
};

export { PLAYGROUNDS };
