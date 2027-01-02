import { BannerWithAction } from "./examples/with-action.tsx";
import { BannerWithActions } from "./examples/with-actions.tsx";
import type { ReactNode } from "react";

/** The examples of a banner with one action, and with two. */
const withAction: ReactNode = <BannerWithAction />;
const withActions: ReactNode = <BannerWithActions />;

export { withAction, withActions };
