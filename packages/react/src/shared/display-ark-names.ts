import type { Names } from "./control-ark-names.ts";
import { avatarAnatomy } from "@ark-ui/react/avatar";
import { qrCodeAnatomy } from "@ark-ui/react/qr-code";

/** Ark UI has no name for where the app's own sign stands in an avatar. */
const AVATAR_NAMES: Names = { ark: avatarAnatomy.keys(), own: ["mark"] };

/** A QR code takes the names of Ark UI's. */
const QR_CODE_NAMES: Names = { ark: qrCodeAnatomy.keys(), own: [] };

export { AVATAR_NAMES, QR_CODE_NAMES };
