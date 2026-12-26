/**
 * What an app imports as `@lynstack/gom-react/announce`: the announcer of
 * the core, which is plain TypeScript on the page and needs no component.
 * An app calls it from a handler or an effect of its own.
 */
export { announce, mountAnnouncer } from "@lynstack/gom-core/announce";
export type { Politeness } from "@lynstack/gom-core/announce";
