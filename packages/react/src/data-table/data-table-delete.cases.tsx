import { Button } from "@lynstack/gom-react/button";
import { MenuItem } from "@lynstack/gom-react/menu";
import type { ReactNode } from "react";

/** What deletes the selected orders. */
function deleteButton(remove: () => void): ReactNode {
  return (
    <Button onClick={remove} size="sm" variant="destructive">
      Xóa
    </Button>
  );
}

/** What deletes one order, in its menu. */
function deleteItem(remove: () => void): ReactNode {
  return (
    <MenuItem onSelect={remove} variant="destructive">
      Xóa đơn
    </MenuItem>
  );
}

export { deleteButton, deleteItem };
