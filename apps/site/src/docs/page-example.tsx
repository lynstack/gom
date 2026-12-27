import { Example } from "@/cases/example.tsx";
import { PlaygroundOf } from "@/playground/playground-of.tsx";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { firstExampleOf } from "@/docs/doc-source.ts";

/**
 * An example of the page `slug`, as its `<Example>` writes it. Under
 * the first example of a component's page stands the playground of the
 * component, when it has one: the page writes no tag for it.
 */
function PageExample(props: {
  readonly children?: ReactNode;
  /** The example: `button/variants`. */
  readonly name: string;
  readonly slug: string;
  readonly theme: Theme;
}): ReactNode {
  return (
    <>
      <Example name={props.name} theme={props.theme}>
        {props.children}
      </Example>
      {props.name === firstExampleOf(props.slug) ? (
        <PlaygroundOf slug={props.slug} />
      ) : undefined}
    </>
  );
}

export { PageExample };
