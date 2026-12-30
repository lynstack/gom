/**
 * What an app imports as `@lynstack/gom-react/file-drop`: the drop of
 * files anywhere on a page, which is plain TypeScript of the core and
 * needs no component. An app calls it from an effect of its own.
 */
export { takeDroppedFiles } from "@lynstack/gom-core/file-drop";
export type {
  FileDropOptions,
  RejectedFile,
  RejectedFileReason,
} from "@lynstack/gom-core/file-drop";
