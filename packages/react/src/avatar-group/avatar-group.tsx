import type { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
import type { ReactNode, Ref } from "react";
import { avatarGroupRecipe } from "@lynstack/gom-core/avatar-group";

import { Avatar } from "#src/avatar/avatar.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** One person of an AvatarGroup, or one device. */
interface GroupedAvatar {
  /** What tells them from the others of the group. */
  readonly id: string;
  /** One or two letters, as for an Avatar. One letter at size `sm`. */
  readonly initials: string;
  /** The URL of the image, which replaces the initials once it has loaded. */
  readonly src?: string | undefined;
  /** The color of their ring. When omitted, the ring is a plain border. */
  readonly identity?: AvatarIdentity | undefined;
}

/** The props of an AvatarGroup: who is in it, how many are shown, and its name. */
interface AvatarGroupProps extends DataAttributes {
  /**
   * Who is in the group, as "Lan, Minh and 5 more". It is not visible: a
   * screen reader reads it in place of the avatars, which say nothing.
   */
  readonly label: string;
  /** The people of the group, the first to show first. */
  readonly avatars: readonly GroupedAvatar[];
  /**
   * How many people there are, when `avatars` holds only some of them.
   * When omitted, `avatars` holds them all.
   */
  readonly count?: number | undefined;
  /**
   * The most circles, the one with the number of those left out among
   * them. A group that fits shows no number.
   *
   * @default 4
   */
  readonly max?: number | undefined;
  /**
   * The width and height of each circle: 20 px for `sm`, 28 px for `md`,
   * 40 px for `lg`.
   *
   * @default "md"
   */
  readonly size?: AvatarSize | undefined;
  /** Classes for layout only: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
  /** The `id` of the root element. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the root element, a `<span>`. */
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}

/** Who is shown, and how many are not. */
interface Shown {
  readonly avatars: readonly GroupedAvatar[];
  readonly rest: number;
}

/**
 * Who a group shows in `max` circles: everyone where they fit, or else
 * one fewer, whose circle holds the number of the others. So that number
 * is never 1 for a person who was given and could stand in its place.
 */
function shownOf(props: AvatarGroupProps): Shown {
  const { avatars, max = 4 } = props;
  const count = Math.max(props.count ?? 0, avatars.length);
  const fits = count <= max && avatars.length === count;
  const shown = fits ? avatars : avatars.slice(0, Math.max(max - 1, 0));
  return { avatars: shown, rest: count - shown.length };
}

/**
 * A few people or devices at a glance: overlapping avatars, and the
 * number of those who are not shown. A screen reader reads its `label`.
 * It is no control: to show every name, put it in a Button that opens a
 * Popover.
 */
function AvatarGroup(props: AvatarGroupProps): ReactNode {
  const { size } = props;
  const { avatars, rest } = shownOf(props);
  const classNames = avatarGroupRecipe({
    classNames: { root: props.className },
    size,
  });
  return (
    <span
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={props.ref}
    >
      <span className={classNames.label} data-part="label">
        {props.label}
      </span>
      {avatars.map((avatar: GroupedAvatar) => (
        <span className={classNames.item} data-part="item" key={avatar.id}>
          <Avatar
            identity={avatar.identity}
            initials={avatar.initials}
            size={size}
            src={avatar.src}
          />
        </span>
      ))}
      {rest > 0 && (
        <span aria-hidden="true" className={classNames.item} data-part="item">
          <span className={classNames.rest} data-part="rest">
            {`+${rest}`}
          </span>
        </span>
      )}
    </span>
  );
}

export { AvatarGroup };
export type { AvatarGroupProps, GroupedAvatar };
