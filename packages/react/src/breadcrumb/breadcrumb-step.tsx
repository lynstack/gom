"use client";

import type { BreadcrumbItem, Step } from "./breadcrumb-path.ts";
import { Menu, MenuLinkItem } from "#src/menu/menu.entry.ts";
import { BreadcrumbSeparator } from "./breadcrumb-separator.tsx";
import { IconButton } from "#src/icon-button/icon-button.tsx";
import { MoreIcon } from "#src/icons/more.tsx";
import type { ReactNode } from "react";
import { breadcrumbRecipe } from "@lynstack/gom-core/breadcrumb";
import { followBy } from "#src/shared/follow.ts";

/** What a BreadcrumbStep takes: the step, and how its links are followed. */
interface BreadcrumbStepProps {
  readonly moreLabel: string;
  readonly onFollow: ((href: string) => void) | undefined;
  readonly step: Step;
}

/** A menu of the pages left out of the row. */
function menuOf(props: BreadcrumbStepProps): ReactNode {
  const { moreLabel, onFollow, step } = props;
  return (
    <Menu
      trigger={
        <IconButton label={moreLabel} size="sm">
          <MoreIcon />
        </IconButton>
      }
    >
      {step.items.map((item: BreadcrumbItem) => (
        <MenuLinkItem href={item.href} key={item.href} onFollow={onFollow}>
          {item.label}
        </MenuLinkItem>
      ))}
    </Menu>
  );
}

/** One step of a breadcrumb: a link to a page above, or the menu of those left out. */
function BreadcrumbStep(props: BreadcrumbStepProps): ReactNode {
  const { onFollow, step } = props;
  const { lead, place } = step;
  const classNames = breadcrumbRecipe({ lead, place });
  return (
    <li className={classNames.item} data-part="item">
      {!lead && <BreadcrumbSeparator className={classNames.separator} />}
      {step.menu
        ? menuOf(props)
        : step.items.map((item: BreadcrumbItem) => (
            <a
              className={classNames.link}
              data-part="link"
              href={item.href}
              key={item.href}
              onClick={followBy(item.href, onFollow)}
            >
              {item.label}
            </a>
          ))}
    </li>
  );
}

export { BreadcrumbStep };
