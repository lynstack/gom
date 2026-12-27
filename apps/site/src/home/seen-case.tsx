"use client";

import type { ComponentType, ReactNode } from "react";
import type { Cases } from "@cases/shared/cases.ts";
import type { DrawerProps } from "@/cases/drawer.tsx";
import { drawerOf } from "@/cases/drawer.tsx";
import { lazy } from "react";

/** The module that `React.lazy` asks for: what renders a case of `cases`, the cases of one component, by the case's name. */
function moduleOf(cases: Cases): {
  readonly default: ComponentType<DrawerProps>;
} {
  return { default: drawerOf(cases) };
}

/**
 * The components that the first page shows a card of, each with what
 * renders its cases, which the browser loads when the card is rendered
 * and not before: the page renders them once the cards are about to be
 * seen (`OnSight`). The page of every other component loads its
 * cases with the page (`cases.generated.ts`).
 */
const SEEN: Readonly<Record<string, ComponentType<DrawerProps>>> = {
  avatar: lazy(async () => {
    const { cases } = await import("@cases/avatar/avatar.cases.tsx");
    return moduleOf(cases);
  }),
  banner: lazy(async () => {
    const { cases } = await import("@cases/banner/banner.cases.tsx");
    return moduleOf(cases);
  }),
  button: lazy(async () => {
    const { cases } = await import("@cases/button/button.cases.tsx");
    return moduleOf(cases);
  }),
  tabs: lazy(async () => {
    const { cases } = await import("@cases/tabs/tabs.cases.tsx");
    return moduleOf(cases);
  }),
  "text-field": lazy(async () => {
    const { cases } = await import("@cases/text-field/text-field.cases.tsx");
    return moduleOf(cases);
  }),
};

/** One case of a component that the first page shows a card of, whose code is loaded when it is rendered. */
function SeenCase(props: {
  readonly component: string;
  readonly name: string;
}): ReactNode {
  const Drawer = SEEN[props.component];
  return Drawer === undefined ? (
    <p role="alert">The first page loads no case of {props.component}.</p>
  ) : (
    <Drawer name={props.name} />
  );
}

export { SeenCase };
