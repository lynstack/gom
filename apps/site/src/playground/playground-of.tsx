import { PLAYGROUNDS } from "@/playground/playgrounds.ts";
import type { ReactNode } from "react";
import { controlsOf } from "@/playground/controls.ts";

/** What the path of the page of a component starts with, under `docs`. */
const COMPONENT_PAGE = "components/";

/**
 * The playground of the component whose page is `slug`, with the
 * controls that the component's source gives, or nothing for a page
 * whose component has none, and for a page of no component.
 */
function PlaygroundOf(props: { readonly slug: string }): ReactNode {
  const name = props.slug.startsWith(COMPONENT_PAGE)
    ? props.slug.slice(COMPONENT_PAGE.length)
    : "";
  const Shown = PLAYGROUNDS[name];
  return Shown === undefined ? undefined : (
    <Shown controls={controlsOf(name)} />
  );
}

export { PlaygroundOf };
