import type { ComponentType } from "react";
import type { PlaygroundProps } from "@/playground/control.ts";
import dynamic from "next/dynamic";

/**
 * The playground of each component that has one, by the component's
 * name: a module of its own in `definitions`, which a page loads when
 * it shows it. The page of a component shows its playground once it is
 * named here.
 */
const PLAYGROUNDS: Readonly<Record<string, ComponentType<PlaygroundProps>>> = {
  avatar: dynamic(async () => {
    const loaded = await import("@/playground/definitions/avatar.tsx");
    return loaded.AvatarPlayground;
  }),
  badge: dynamic(async () => {
    const loaded = await import("@/playground/definitions/badge.tsx");
    return loaded.BadgePlayground;
  }),
  banner: dynamic(async () => {
    const loaded = await import("@/playground/definitions/banner.tsx");
    return loaded.BannerPlayground;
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
  dialog: dynamic(async () => {
    const loaded = await import("@/playground/definitions/dialog.tsx");
    return loaded.DialogPlayground;
  }),
  "icon-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/icon-button.tsx");
    return loaded.IconButtonPlayground;
  }),
  popover: dynamic(async () => {
    const loaded = await import("@/playground/definitions/popover.tsx");
    return loaded.PopoverPlayground;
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
  skeleton: dynamic(async () => {
    const loaded = await import("@/playground/definitions/skeleton.tsx");
    return loaded.SkeletonPlayground;
  }),
  spinner: dynamic(async () => {
    const loaded = await import("@/playground/definitions/spinner.tsx");
    return loaded.SpinnerPlayground;
  }),
  switch: dynamic(async () => {
    const loaded = await import("@/playground/definitions/switch.tsx");
    return loaded.SwitchPlayground;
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
  "toggle-button": dynamic(async () => {
    const loaded = await import("@/playground/definitions/toggle-button.tsx");
    return loaded.ToggleButtonPlayground;
  }),
  tooltip: dynamic(async () => {
    const loaded = await import("@/playground/definitions/tooltip.tsx");
    return loaded.TooltipPlayground;
  }),
};

export { PLAYGROUNDS };
