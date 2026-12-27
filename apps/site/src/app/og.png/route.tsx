import { cardPicture } from "@/site/pictures.tsx";

/** Drawn once, when the site is built. */
export const dynamic = "force-static";

/** The picture that a shared link shows. */
function GET(): Response {
  return cardPicture();
}

export { GET };
