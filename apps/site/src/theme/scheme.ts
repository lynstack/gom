/** Where the site keeps the scheme that a person chose, in what the browser keeps for it. */
const SCHEME_KEY = "scheme";

/**
 * The script that sets the scheme before the first paint, as a host sets
 * it, and again whenever what decides it changes: what the address asks
 * for (`?scheme=dark`), else what the person chose here, in this tab or
 * in another, else the system's, which the page follows while it is
 * open. A browser that keeps nothing for the site leaves the system's.
 */
const SCHEME_SCRIPT = `(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  function chosen() {
    const asked = new URLSearchParams(location.search).get("scheme");
    try {
      return asked ?? localStorage.getItem(${JSON.stringify(SCHEME_KEY)});
    } catch {
      return asked;
    }
  }
  function set() {
    const scheme = chosen();
    root.classList.toggle(
      "dark",
      scheme === "dark" || (scheme !== "light" && system.matches),
    );
  }
  system.addEventListener("change", set);
  addEventListener("storage", set);
  set();
})();`;

export { SCHEME_KEY, SCHEME_SCRIPT };
