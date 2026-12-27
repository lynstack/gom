import { EditorPanel } from "@/home/showcase/editor-panel.tsx";
import { FeedbackPanel } from "@/home/showcase/feedback-panel.tsx";
import { LoadingPanel } from "@/home/showcase/loading-panel.tsx";
import { LookSwitch } from "@/home/showcase/look-switch.tsx";
import type { ReactNode } from "react";
import { SettingsPanel } from "@/home/showcase/settings-panel.tsx";
import { TeamPanel } from "@/home/showcase/team-panel.tsx";
import type { Theme } from "@/theme/themes.ts";

/** What the showcase is, and what to do with it. */
function says(): ReactNode {
  return (
    <div>
      <h2 className="font-semibold" id="showcase">
        Try the components
      </h2>
      <p className="mt-1 text-sm/6 text-muted-foreground">
        Every control here is the library’s own. Type, toggle, open a menu, then
        change the theme.
      </p>
    </div>
  );
}

/**
 * The components at work together, on the first page of the site: five
 * panels as an app would build them, each one usable, under the two
 * switches that change the theme and the color scheme of the whole page
 * where the reader is. On a wide screen the form stands beside two
 * columns of two panels; on a narrow one they stack.
 */
function Showcase(props: { readonly theme: Theme }): ReactNode {
  return (
    <section aria-labelledby="showcase" className="scroll-mt-20" id="live">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        {says()}
        <LookSwitch theme={props.theme} />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <SettingsPanel className="md:row-span-2 lg:col-span-5" />
        <TeamPanel className="lg:col-span-4" />
        <EditorPanel className="lg:col-span-3" />
        <FeedbackPanel className="lg:col-span-4" />
        <LoadingPanel className="lg:col-span-3" />
      </div>
    </section>
  );
}

export { Showcase };
