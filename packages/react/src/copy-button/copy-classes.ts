import type { ButtonVariant } from "@lynstack/gom-core/button";
import type { CopyButtonSize } from "@lynstack/gom-core/copy-button";
import type { IconButtonVariant } from "@lynstack/gom-core/icon-button";
import { buttonRecipe } from "@lynstack/gom-core/button";
import { copyButtonRecipe } from "@lynstack/gom-core/copy-button";
import { iconButtonRecipe } from "@lynstack/gom-core/icon-button";

/** What the classes of a copy button are made from: its look, its size, and the app's own. */
type Look = Readonly<{
  className?: string | undefined;
  size?: CopyButtonSize | undefined;
}> &
  (
    | {
        readonly labelHidden?: false | undefined;
        readonly variant?: ButtonVariant | undefined;
      }
    | {
        readonly labelHidden: true;
        readonly variant?: IconButtonVariant | undefined;
      }
  );

/** The classes of a copy button: those of the button that it is, a Button or an IconButton, and those of what stands in it. */
function classesOf(
  look: Look,
): Readonly<Record<"button" | "content" | "indicator", string>> {
  const { className, labelHidden, size } = look;
  const button =
    look.labelHidden === true
      ? iconButtonRecipe({ className, size, variant: look.variant })
      : buttonRecipe({ className, size, variant: look.variant });
  return { ...copyButtonRecipe({ labelHidden, size }), button };
}

export { classesOf };
