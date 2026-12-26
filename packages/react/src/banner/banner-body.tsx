"use client";

import type { BannerPart } from "@lynstack/gom-core/banner";
import type { Politeness } from "@lynstack/gom-core/announce";
import type { ReactNode } from "react";

import { useSaid } from "./banner-said.ts";

/** What a BannerBody takes: the words of a banner, the app's own actions, and how the words are said. */
interface BannerBodyProps {
  readonly classNames: Readonly<Record<BannerPart, string>>;
  readonly title: ReactNode;
  readonly children: ReactNode;
  readonly actions: ReactNode;
  /** How the words are said to a screen reader when they appear and when they change. Left out, they are not. */
  readonly announce: Politeness | undefined;
}

/**
 * The body of a Banner: its title and its message, and the actions under
 * them or at their end. The words are what a screen reader is told of a
 * banner that is announced, and not the actions. A title or actions that
 * React draws nothing for, `false` or `""`, have no part.
 */
function BannerBody(props: BannerBodyProps): ReactNode {
  const { actions, classNames, title } = props;
  const words = useSaid(props.announce);
  return (
    <div className={classNames.body} data-part="body">
      <div className={classNames.words} data-part="words" ref={words}>
        {Boolean(title) && (
          <p className={classNames.title} data-part="title">
            {title}
          </p>
        )}
        <div className={classNames.message} data-part="message">
          {props.children}
        </div>
      </div>
      {Boolean(actions) && (
        <div className={classNames.action} data-part="action">
          {actions}
        </div>
      )}
    </div>
  );
}

export { BannerBody };
