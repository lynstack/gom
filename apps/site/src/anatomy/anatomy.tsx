import { drawnParts, litLines } from "@/anatomy/anatomy-lights.ts";
import { AnatomyView } from "@/anatomy/anatomy-view.tsx";
import { Drawn } from "@/cases/drawn.tsx";
import type { ReactNode } from "react";
import { anatomyOf } from "@/docs/doc-source.ts";
import { completeOf } from "@/specimens/complete.tsx";
import { linesOf } from "@/code/highlight.ts";
import { specimenOf } from "@/specimens/specimens.tsx";

/**
 * The anatomy of the component whose page is `slug`, as the page writes
 * it in `<Anatomy>`: a picture of its example, or of the component as the
 * site draws it when it floats or its example lacks some of its parts,
 * the parts that the page lists, and the code that writes them, colored
 * on the server.
 */
async function Anatomy(props: { readonly slug: string }): Promise<ReactNode> {
  const found = anatomyOf(props.slug);
  if (found === undefined) {
    return undefined;
  }
  const [component = "", name = ""] = found.example.split("/");
  const lines = await linesOf((found.code ?? "").trimEnd(), "tsx");
  return (
    <AnatomyView
      lines={litLines(lines, found.parts)}
      parts={drawnParts(found.parts)}
    >
      {completeOf(found.of) ?? specimenOf(found.of) ?? (
        <Drawn component={component} name={name} />
      )}
    </AnatomyView>
  );
}

export { Anatomy };
