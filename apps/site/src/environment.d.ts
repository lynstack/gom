/** What the build of the site reads of where it is served, and of who owns it. */
declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * The folder that the site is served from, `/gom` on GitHub Pages:
     * what `basePath` of `next.config.ts` is. Nothing where the site is
     * served from the root, as on a machine.
     */
    readonly NEXT_PUBLIC_BASE_PATH?: string;
    /** The code of Bing Webmaster Tools: the `content` of its `msvalidate.01` tag. */
    readonly BING_SITE_VERIFICATION?: string;
    /** The code of Google Search Console: the `content` of its `google-site-verification` tag. */
    readonly GOOGLE_SITE_VERIFICATION?: string;
    /** The code of Yandex Webmaster: the `content` of its `yandex-verification` tag. */
    readonly YANDEX_SITE_VERIFICATION?: string;
  }
}
