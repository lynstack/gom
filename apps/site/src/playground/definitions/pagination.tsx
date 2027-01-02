"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { PaginationSize } from "@lynstack/gom-react/pagination";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a pagination that its playground sets. */
type Shown = Readonly<{
  label: string;
  nextLabel: string;
  page: number;
  pageCount: number;
  previousLabel: string;
  size: PaginationSize;
}>;

const OPENS: Shown = {
  label: "Pages of invoices",
  nextLabel: "Next page",
  page: 3,
  pageCount: 24,
  previousLabel: "Previous page",
  size: "md",
};

function pageLabel(page: number): string {
  return `Page ${page}`;
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, nextLabel, page, pageCount, previousLabel, size } =
    props.shown;
  return (
    <Pagination
      className="justify-center"
      label={label}
      nextLabel={nextLabel}
      onPageChange={(next: number) => {
        props.change("page", next);
      }}
      page={page}
      pageCount={pageCount}
      pageLabel={pageLabel}
      previousLabel={previousLabel}
      size={size}
    />
  );
}

/** The playground of Pagination. */
function PaginationPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onPageChange={setPage}", "pageLabel={pageLabel}"]}
      opens={OPENS}
      preview={preview}
      tag="Pagination"
    />
  );
}

export { PaginationPlayground };
