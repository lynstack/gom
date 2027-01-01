/** The keys held with Enter, as Ark UI says them. */
interface HeldKeys {
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
}

/** What Ark UI says of a link that a key chose. */
interface ChosenLink {
  readonly modifiers?: HeldKeys | undefined;
  readonly node: Readonly<Pick<HTMLAnchorElement, "dispatchEvent">>;
}

/** The name of the key as WebKit alone has it, and asks for it. */
const ENTER = { keyIdentifier: "Enter" };

/**
 * The event that makes the browser follow a link for Enter. WebKit opens
 * a link elsewhere for a key with another held, and never for a click
 * that a script made.
 */
function eventFor(held: HeldKeys | undefined): Event {
  const other = Object.values(held ?? {}).includes(true);
  return other && "keyIdentifier" in KeyboardEvent.prototype
    ? new KeyboardEvent("keydown", { ...held, ...ENTER })
    : new MouseEvent("click", { ...held, cancelable: true });
}

/**
 * Follows the link of a menu that Enter or Space chose. The focus is on
 * the list, so the browser does not. Ark UI would press the link too, but
 * by a click that cannot be cancelled, which a router could not take. This
 * one can be, and does not bubble: Ark UI would hear it as another choice.
 * So a link of a menu listens as the event comes down (`onClickCapture`).
 */
function followLink(link: ChosenLink): void {
  queueMicrotask(() => {
    link.node.dispatchEvent(eventFor(link.modifiers));
  });
}

export { followLink };
