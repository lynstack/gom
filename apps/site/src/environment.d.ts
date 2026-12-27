/** What the build of the site reads of where it is served. */
declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * The folder that the site is served from, `/gom` on GitHub Pages:
     * what `basePath` of `next.config.ts` is. Nothing where the site is
     * served from the root, as on a machine.
     */
    readonly NEXT_PUBLIC_BASE_PATH?: string;
  }
}
