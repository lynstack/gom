import { iconPicture } from "@/site/pictures.tsx";

/** Drawn once, when the site is built. */
export const dynamic = "force-static";

/** The icon that a phone puts on its home screen. */
function GET(): Response {
  return iconPicture();
}

export { GET };
