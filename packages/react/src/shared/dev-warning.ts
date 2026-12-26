/**
 * What the app's bundler writes in place of `process.env.NODE_ENV`, and
 * what Node.js holds there.
 */
declare const process: {
  readonly env: { readonly NODE_ENV?: string | undefined };
};

/**
 * Warns whoever builds the app, in the console, that a component is used
 * in a way that shows nothing: the one way a component of the library
 * logs. It says nothing in an app built for production.
 */
function warnInDevelopment(message: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.warn(message);
  }
}

export { warnInDevelopment };
