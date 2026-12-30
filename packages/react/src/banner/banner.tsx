"use client";

import type { BannerLayout, BannerVariant } from "@lynstack/gom-core/banner";
import type { CSSProperties, ReactElement, ReactNode, Ref } from "react";
import type { Politeness } from "@lynstack/gom-core/announce";
import { bannerRecipe } from "@lynstack/gom-core/banner";

import { BannerBody } from "./banner-body.tsx";
import { BannerSign } from "./banner-sign.tsx";
import { CloseIcon } from "#src/shared/close-icon.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** Every prop of a Banner, without the rule that ties `onClose` to `closeLabel`. */
interface BannerBaseProps extends DataAttributes {
  /** The message: a sentence or two, which may contain a link. */
  readonly children: ReactNode;
  /**
   * The meaning of the message, shown by its color and its icon.
   *
   * @default "neutral"
   */
  readonly variant?: BannerVariant | undefined;
  /**
   * Its shape: a `box` in the content, or a `strip` that spans its
   * container from edge to edge, under a header.
   *
   * @default "box"
   */
  readonly layout?: BannerLayout | undefined;
  /**
   * For a `strip`: the width of the page's column, any CSS length, such
   * as `72rem` or `var(--container-page)`. The fill still goes from edge
   * to edge, and the content lines up with a centered column of that
   * width that has 16 px of padding at each side. When omitted, the
   * content goes from edge to edge too. A `box` does not use it.
   */
  readonly column?: string | undefined;
  /**
   * Your own icon, 20 px at most, in place of the icon of the variant.
   * It is hidden from screen readers: the text carries the meaning. When
   * omitted, the banner renders the icon of its variant. A banner always
   * has an icon.
   */
  readonly icon?: Readonly<ReactElement> | undefined;
  /**
   * A few words that summarize the message, shown above it. It is a
   * paragraph, not a heading. When it is omitted, or a value React
   * renders nothing for, such as `false` or `""`, the banner has no
   * title.
   */
  readonly title?: ReactNode | undefined;
  /**
   * What the user can do about the message: your own `Button`s, each
   * with `variant="outline"` and `size="sm"`. Usually one, and three at
   * most. When it is omitted, or a value React renders nothing for, the
   * banner has no actions.
   */
  readonly actions?: ReactNode | undefined;
  /**
   * Called when the user clicks the close button, so that your app
   * removes the banner: the banner does not hide itself. Pass it
   * together with `closeLabel`, never alone. When omitted, the banner
   * has no close button.
   */
  readonly onClose?: (() => void) | undefined;
  /**
   * The accessible name of the close button. Pass it together with
   * `onClose`, never alone.
   */
  readonly closeLabel?: string | undefined;
  /**
   * Announces the title and the message to screen readers when the
   * banner appears and when they change: `polite` waits for the screen
   * reader to finish speaking, `assertive` interrupts it. When omitted,
   * nothing is announced: the banner is read where it stands in the
   * page.
   */
  readonly announce?: Politeness | undefined;
  /** Classes for layout only: a margin, a width, or a position in a grid. */
  readonly className?: string | undefined;
  /** The `id` of the banner's root element, a `<div>`. When omitted, it has none. */
  readonly id?: string | undefined;
  /**
   * A ref to the banner's root element, a `<div>`, to scroll it into
   * view or to measure it. The banner itself never receives focus.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The rule that ties `onClose` to `closeLabel`: a dismissible banner has
 * both, and any other banner has neither. A close button with no
 * accessible name does not compile.
 */
type BannerCloseProps =
  | { readonly onClose: () => void; readonly closeLabel: string }
  | { readonly onClose?: undefined; readonly closeLabel?: undefined };

/**
 * The props of a Banner: its message, its variant, its layout and its
 * optional parts. `onClose` and `closeLabel` are passed together or not
 * at all, so a component that wraps a Banner takes these props and
 * spreads them whole.
 */
type BannerProps = BannerBaseProps & BannerCloseProps;

/** The style of a banner that has a column. */
type ColumnStyle = CSSProperties & { readonly "--banner-column": string };

/** The style that tells the recipe the width of the page's column, or none. */
function columnOf(column: string | undefined): ColumnStyle | undefined {
  return column === undefined ? undefined : { "--banner-column": column };
}

/**
 * An inline message in the flow of the page, next to the content it is
 * about, which stays until your app removes it. It is a block as wide as
 * its container, and has no role: with `announce`, its title and its
 * message are announced through the announcer when it appears after the
 * page has loaded, and when they change. It never receives focus, and
 * never hides itself: `onClose` asks your app to remove it.
 */
function Banner(props: BannerProps): ReactNode {
  const { icon, layout, onClose, variant = "neutral" } = props;
  const classNames = bannerRecipe({
    classNames: { root: props.className },
    layout,
    variant,
  });

  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={props.ref}
      style={columnOf(props.column)}
    >
      <span
        aria-hidden="true"
        className={classNames.indicator}
        data-part="indicator"
      >
        {icon ?? <BannerSign variant={variant} />}
      </span>
      <BannerBody
        actions={props.actions}
        announce={props.announce}
        classNames={classNames}
        title={props.title}
      >
        {props.children}
      </BannerBody>
      {onClose !== undefined && (
        <button
          aria-label={props.closeLabel}
          className={classNames.closeTrigger}
          data-part="close-trigger"
          onClick={() => {
            onClose();
          }}
          type="button"
        >
          <CloseIcon className={classNames.icon} />
        </button>
      )}
    </div>
  );
}

export { Banner };
export type { BannerBaseProps, BannerCloseProps, BannerProps };
