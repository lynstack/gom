/**
 * Where the anatomy of a component puts a number for each part, around
 * the component, and where the leader from the number ends on the part.
 * It is told the boxes alone, so that it is the same on any page.
 */

/** A box on the stage, in px from the stage's own corner. */
interface Box {
  readonly bottom: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
}

/** A point on the stage: how far across, then how far down, in px. */
type Point = readonly [number, number];

/** One part on the stage: its box, where its leader ends on it, and where its number stands. */
interface Place {
  readonly at: Point;
  readonly box: Box;
  readonly pin: Point;
}

/** The side of the whole that a number stands beside. */
type Side = "bottom" | "left" | "right" | "top";

/** The sides, in the order one is taken when two are as good. */
const SIDES: readonly Side[] = ["top", "bottom", "left", "right"];

/** How far around the whole its edge is drawn, in px. */
const AROUND = 10;

/** How far from that edge a number stands, in px, where there is room. */
const AWAY = 34;

/** The least room between two numbers on one side, and between a number and a corner, in px. */
const APART = 32;
const FROM_CORNER = 18;

/** The room a number beside the whole keeps to the edge of the stage, in px: half its width, and a little more. */
const INSIDE = 16;

/** The least room between the edge and the middle of a number beside it, in px: half the number, which then touches it. */
const TOUCHING = 12;

/** Half of a measure. */
const HALF = 0.5;

/** The name of a part as the page carries it, in `data-part`: `helperText` is `helper-text`. */
function nameOnPage(part: string): string {
  return part.replaceAll(
    /[A-Z]/gu,
    (letter: string) => `-${letter.toLowerCase()}`,
  );
}

/** `box` drawn `by` px larger on each side. */
function grown(box: Box, by: number): Box {
  return {
    bottom: box.bottom + by,
    left: box.left - by,
    right: box.right + by,
    top: box.top - by,
  };
}

/** `value`, no less than `least` and no more than `most`. */
function within(value: number, least: number, most: number): number {
  return Math.min(Math.max(value, least), Math.max(least, most));
}

/** How far `box` is from each side of `whole`, in px. */
function farFrom(box: Box, whole: Box): Readonly<Record<Side, number>> {
  return {
    bottom: whole.bottom - box.bottom,
    left: box.left - whole.left,
    right: whole.right - box.right,
    top: box.top - whole.top,
  };
}

/**
 * The side that the number of `box` stands beside: the one the box is
 * nearest, and of those it is as near, the one with the fewest numbers.
 */
function sideOf(
  box: Box,
  whole: Box,
  taken: Readonly<Record<Side, number>>,
): Side {
  const far = farFrom(box, whole);
  const least = Math.min(...SIDES.map((side: Side) => far[side]));
  const [first = "top", ...near] = SIDES.filter(
    (side: Side) => far[side] <= least + 1,
  );
  let chosen = first;
  for (const side of near) {
    chosen = taken[side] < taken[chosen] ? side : chosen;
  }
  return chosen;
}

/** What a part asks of the anatomy: the side its number stands beside, and where along that side. */
interface Asked {
  readonly along: number;
  readonly box: Box;
  readonly side: Side;
}

/** Whether a number on `side` stands over or under the whole, and so is placed across it. */
function acrossThe(side: Side): boolean {
  return side === "top" || side === "bottom";
}

/** What `box` asks: the side it is nearest, and its own middle along that side. */
function askOf(
  box: Box,
  whole: Box,
  taken: Readonly<Record<Side, number>>,
): Asked {
  const side = sideOf(box, whole, taken);
  return {
    along: acrossThe(side)
      ? (box.left + box.right) * HALF
      : (box.top + box.bottom) * HALF,
    box,
    side,
  };
}

/**
 * What each of `boxes` asks, one after the other, so that a side that
 * has many numbers is passed over by a part that is as near another.
 * `first` is asked for the first part, when the whole is one.
 */
function asksOf(
  whole: Box,
  boxes: readonly (Box | undefined)[],
  first: Asked | undefined,
): readonly (Asked | undefined)[] {
  const taken: Record<Side, number> = { bottom: 0, left: 0, right: 0, top: 0 };
  return boxes.map((box: Box | undefined, at: number) => {
    const asked = at === 0 && first !== undefined ? first : undefined;
    const found =
      asked ?? (box === undefined ? undefined : askOf(box, whole, taken));
    taken[found?.side ?? "top"] += found === undefined ? 0 : 1;
    return found;
  });
}

/**
 * Each of `wanted`, which go up, moved on until no two numbers touch,
 * then back as far as it takes for the last to end at `most`.
 */
function apart(wanted: readonly number[], most: number): readonly number[] {
  let before = Number.NEGATIVE_INFINITY;
  const on = wanted.map((along: number) => {
    before = Math.max(along, before + APART);
    return before;
  });
  let after = most + APART;
  return on
    .toReversed()
    .map((along: number) => {
      after = Math.min(along, after - APART);
      return after;
    })
    .toReversed();
}

/** `asked`, with the numbers of each side moved apart along it until no two touch, and none far past the end of `edge`. */
function settled(
  asked: readonly (Asked | undefined)[],
  edge: Box,
): readonly (Asked | undefined)[] {
  const moved = [...asked];
  for (const side of SIDES) {
    const here = asked
      .flatMap((one: Asked | undefined, at: number) =>
        one?.side === side ? [{ ...one, at }] : [],
      )
      .toSorted(
        (one: Readonly<Asked>, other: Readonly<Asked>) =>
          one.along - other.along,
      );
    const places = apart(
      here.map((one: Readonly<Asked>) => one.along),
      acrossThe(side) ? edge.right : edge.bottom + AWAY,
    );
    for (const [order, { at, ...one }] of here.entries()) {
      moved[at] = { ...one, along: places[order] ?? one.along };
    }
  }
  return moved;
}

/** Where the leader of a part ends: on the edge of its box that faces its number, as near the number as the box reaches. */
function endOn(asked: Asked): Point {
  const { along, box, side } = asked;
  const across = within(along, box.left, box.right);
  const down = within(along, box.top, box.bottom);
  const ends: Readonly<Record<Side, Point>> = {
    bottom: [across, box.bottom],
    left: [box.left, down],
    right: [box.right, down],
    top: [across, box.top],
  };
  return ends[side];
}

/** Where the number of a part stands, outside `edge`, `beside` it when it is at a side. */
function pinOf(asked: Asked, edge: Box, beside: number): Point {
  const pins: Readonly<Record<Side, Point>> = {
    bottom: [asked.along, edge.bottom + AWAY],
    left: [edge.left - beside, asked.along],
    right: [edge.right + beside, asked.along],
    top: [asked.along, edge.top - AWAY],
  };
  return pins[asked.side];
}

/**
 * A place for each of `boxes`, the parts of a component whose box on the
 * stage is `whole`: each number stands beside the side its part is
 * nearest, away from the others, and its leader ends on the part. The
 * first part is the whole when `rooted`: its number stands over its
 * corner, and its leader ends on its edge. A part with no box has no
 * place.
 */
function placesOf(
  whole: Box,
  boxes: readonly (Box | undefined)[],
  rooted: boolean,
): readonly (Place | undefined)[] {
  const edge = grown(whole, AROUND);
  const beside = within(edge.left - INSIDE, TOUCHING, AWAY);
  const corner: Asked = {
    along: edge.left + FROM_CORNER,
    box: { ...edge, bottom: edge.top },
    side: "top",
  };
  return settled(asksOf(whole, boxes, rooted ? corner : undefined), edge).map(
    (asked: Asked | undefined) =>
      asked === undefined
        ? undefined
        : { at: endOn(asked), box: asked.box, pin: pinOf(asked, edge, beside) },
  );
}

export { AROUND, grown, nameOnPage, placesOf };
export type { Box, Place, Point };
