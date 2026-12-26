"use client";

import type { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
import type { ReactElement, ReactNode, Ref } from "react";
import { Avatar as ArkAvatar } from "@ark-ui/react/avatar";
import { avatarRecipe } from "@lynstack/gom-core/avatar";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of an Avatar: its initials, its image, the color of its ring, its size and your own status mark. */
interface AvatarProps extends DataAttributes {
  /**
   * One or two letters, shown as the fallback while the image loads,
   * when it fails to load and when there is none. One letter at size
   * `sm`.
   */
  readonly initials: string;
  /**
   * The URL of the image, which replaces the initials once it has
   * loaded. When omitted, the initials stay.
   */
  readonly src?: string | undefined;
  /**
   * The color of its ring, which distinguishes one person or device
   * from another. When omitted, the ring is a plain border. There is no
   * `none` value to pass: only `avatarRecipe` names it.
   */
  readonly identity?: AvatarIdentity | undefined;
  /**
   * Its width and height: 20 px for `sm`, 28 px for `md`, 40 px for
   * `lg`.
   *
   * @default "md"
   */
  readonly size?: AvatarSize | undefined;
  /**
   * A small indicator of your own at its bottom end corner, such as a
   * presence dot. It is hidden from screen readers with the avatar: say
   * the same in the text next to it.
   */
  readonly mark?: Readonly<ReactElement> | undefined;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, the library generates one. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<span>`, to measure it or to find it. */
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}

/**
 * A circle that represents a person or a device: an image, or the
 * initials shown as a fallback while it loads and when there is none. It
 * is hidden from screen readers, so always pair it with the name it
 * represents: next to it, or in the label of the button that contains
 * it.
 */
function Avatar(props: AvatarProps): ReactNode {
  const { id, mark, src } = props;
  const classNames = avatarRecipe({
    classNames: { root: props.className },
    identity: props.identity,
    size: props.size,
  });
  return (
    // Ark UI's next major version draws its root as a `<span>`: this one
    // is the library's own, so that the change moves nothing. Ark UI
    // finds its root by its id, so the app's is handed to it.
    <ArkAvatar.Root asChild ids={id === undefined ? undefined : { root: id }}>
      <span
        {...dataAttributesOf(props)}
        aria-hidden="true"
        className={classNames.root}
        // What this element writes takes the place of what Ark UI gives
        // it, so the names follow the app's attributes here.
        data-part="root"
        data-scope="avatar"
        ref={props.ref}
      >
        <ArkAvatar.Fallback className={classNames.fallback}>
          {props.initials}
        </ArkAvatar.Fallback>
        {src !== undefined && (
          // A picture at another address is another picture: the
          // initials stand in again until it has loaded.
          <ArkAvatar.Image
            alt=""
            className={classNames.image}
            key={src}
            src={src}
          />
        )}
        {mark !== undefined && (
          <span className={classNames.mark} data-part="mark">
            {mark}
          </span>
        )}
      </span>
    </ArkAvatar.Root>
  );
}

export { Avatar };
export type { AvatarProps };
