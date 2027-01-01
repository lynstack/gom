import CodingAgents from "@docs/start/coding-agents.md";
import type { DocGroup } from "@/docs/doc-page.ts";
import Installation from "@docs/start/installation.md";
import Introduction from "@docs/start/introduction.md";

/** The pages of the docs under "Get started", in their order. */
const START: DocGroup = {
  name: "Get started",
  pages: [
    { Content: Introduction, slug: "start/introduction" },
    { Content: Installation, slug: "start/installation" },
    { Content: CodingAgents, slug: "start/coding-agents" },
  ],
};

export { START };
