/**
 * The arrows at the two ends of a group of radio buttons. The browser
 * moves the choice by the arrows itself, and passes over a button that
 * is disabled. From the last button Chromium and Firefox go on to the
 * first, and from the first back to the last, where WebKit stops. So
 * that a group goes round in every browser, the arrow that would leave
 * it by an end is answered here, and every other key is the browser's.
 */
import type { SyntheticEvent } from "react";

/** Each arrow: whether it moves to the next radio button, or to the one before. */
const TO_THE_NEXT = new Map([
  ["ArrowDown", true],
  ["ArrowRight", true],
  ["ArrowUp", false],
  ["ArrowLeft", false],
]);

/** Where the last radio button is among those of its group. */
const LAST = -1;

/**
 * The radio buttons named `name` in `group` that can be chosen, in the
 * order of the page: none that is disabled, itself or by its group.
 */
function choosableIn(
  group: Element,
  name: string,
): readonly HTMLInputElement[] {
  const radios = group.querySelectorAll<HTMLInputElement>(
    "input[type=radio]:enabled",
  );
  return [...radios].filter(
    (radio: Element) => radio.getAttribute("name") === name,
  );
}

/**
 * The radio button that an arrow leads to from `radio`, when `radio` is
 * the end of its group that the arrow leaves by: the one at the other
 * end. Nothing from any other button, and nothing in a group of one.
 */
function aroundFrom(
  radio: Element,
  name: string,
  toTheNext: boolean,
): HTMLInputElement | undefined {
  const all = choosableIn(radio.closest("fieldset") ?? document.body, name);
  const [first] = all;
  const last = all.at(LAST);
  const [end, other] = toTheNext ? [last, first] : [first, last];
  return radio === end && other !== radio ? other : undefined;
}

/**
 * Answers an arrow pressed on the radio button at an end of its group,
 * which leads out of the group there: it chooses the button at the
 * other end and gives it the focus, as the browser does with the next
 * button anywhere else. It leaves to the browser any other key, and an
 * arrow pressed with a key that changes what it does.
 */
function goRound(event: KeyboardEvent): void {
  const toTheNext = TO_THE_NEXT.get(event.key);
  const radio = event.target;
  const changed = event.altKey || event.ctrlKey || event.metaKey;
  if (toTheNext === undefined || changed) {
    return;
  }
  const other =
    radio instanceof HTMLInputElement
      ? aroundFrom(radio, radio.name, toTheNext)
      : undefined;
  if (other !== undefined) {
    event.preventDefault();
    other.focus();
    other.click();
  }
}

/** What a radio button of a group does with a key that React hands it. */
function goRoundByKey(
  event: SyntheticEvent<HTMLInputElement, KeyboardEvent>,
): void {
  goRound(event.nativeEvent);
}

export { goRound, goRoundByKey };
